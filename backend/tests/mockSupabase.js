import crypto from 'node:crypto';

/**
 * Lightweight in-memory Supabase query builder & Auth mock for thorough Express API testing
 * without needing live Supabase network credentials.
 */
export function createMockSupabase(initialDb = {}) {
  const db = {
    profiles: [...(initialDb.profiles || [])],
    customers: [...(initialDb.customers || [])],
    shipments: [...(initialDb.shipments || [])],
    shipment_tracking_events: [...(initialDb.shipment_tracking_events || [])],
    branches: [...(initialDb.branches || [])],
    riders: [...(initialDb.riders || [])],
    staff: [...(initialDb.staff || [])],
    shipment_assignments: [...(initialDb.shipment_assignments || [])],
    payments: [...(initialDb.payments || [])],
    cod_transactions: [...(initialDb.cod_transactions || [])],
    delivery_attempts: [...(initialDb.delivery_attempts || [])],
    service_areas: [...(initialDb.service_areas || [])],
    website_settings: [...(initialDb.website_settings || [])],
    notifications: [...(initialDb.notifications || [])],
    audit_logs: [...(initialDb.audit_logs || [])],
  };

  class QueryBuilder {
    constructor(table) {
      this.table = table;
      this.mode = 'select';
      this.filters = [];
      this.orClause = null;
      this.insertPayload = null;
      this.updatePayload = null;
      this.upsertPayload = null;
      this.orderCol = null;
      this.orderAsc = true;
      this.rangeBounds = null;
      this.expectSingle = false;
      this.expectMaybeSingle = false;
    }

    select() {
      return this;
    }

    insert(payload) {
      this.mode = 'insert';
      this.insertPayload = payload;
      return this;
    }

    update(payload) {
      this.mode = 'update';
      this.updatePayload = payload;
      return this;
    }

    upsert(payload) {
      this.mode = 'upsert';
      this.upsertPayload = payload;
      return this;
    }

    delete() {
      this.mode = 'delete';
      return this;
    }

    eq(col, val) {
      this.filters.push((row) => row[col] === val);
      return this;
    }

    or(clause) {
      this.orClause = clause;
      return this;
    }

    order(col, { ascending = true } = {}) {
      this.orderCol = col;
      this.orderAsc = ascending;
      return this;
    }

    range(from, to) {
      this.rangeBounds = [from, to];
      return this;
    }

    single() {
      this.expectSingle = true;
      return this;
    }

    maybeSingle() {
      this.expectMaybeSingle = true;
      return this;
    }

    _applyFilters(rows) {
      return rows.filter((row) => {
        if (!this.filters.every((fn) => fn(row))) return false;
        if (this.orClause) {
          const parts = this.orClause.split(',');
          const matched = parts.some((part) => {
            const [col, op, rawVal] = part.split('.');
            if (op === 'ilike') {
              const needle = rawVal.replace(/%/g, '').toLowerCase();
              return String(row[col] || '')
                .toLowerCase()
                .includes(needle);
            }
            return false;
          });
          if (!matched) return false;
        }
        return true;
      });
    }

    async _exec() {
      const rows = db[this.table] || [];

      if (this.mode === 'insert') {
        const items = Array.isArray(this.insertPayload)
          ? this.insertPayload
          : [this.insertPayload];
        const inserted = items.map((item) => ({
          id: item.id || crypto.randomUUID(),
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          ...item,
        }));
        rows.push(...inserted);
        const result = this.expectSingle ? inserted[0] : inserted;
        return { data: result, error: null };
      }

      if (this.mode === 'upsert') {
        const item = this.upsertPayload;
        const idx = rows.findIndex(
          (r) =>
            (item.id && r.id === item.id) ||
            (item.setting_key && r.setting_key === item.setting_key)
        );
        if (idx >= 0) {
          rows[idx] = { ...rows[idx], ...item, updated_at: new Date().toISOString() };
          return { data: this.expectSingle ? rows[idx] : [rows[idx]], error: null };
        }
        const created = {
          id: item.id || crypto.randomUUID(),
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          ...item,
        };
        rows.push(created);
        return { data: this.expectSingle ? created : [created], error: null };
      }

      if (this.mode === 'update') {
        const matches = this._applyFilters(rows);
        const updated = matches.map((m) => {
          Object.assign(m, this.updatePayload, { updated_at: new Date().toISOString() });
          return m;
        });
        if (this.expectSingle && updated.length === 0) {
          return { data: null, error: { message: 'Not found' } };
        }
        return { data: this.expectSingle ? updated[0] : updated, error: null };
      }

      if (this.mode === 'delete') {
        const matches = new Set(this._applyFilters(rows).map((r) => r.id));
        db[this.table] = rows.filter((r) => !matches.has(r.id));
        return { data: null, error: null };
      }

      // SELECT
      let result = this._applyFilters(rows);
      if (this.orderCol) {
        result = [...result].sort((a, b) => {
          const av = a[this.orderCol] || '';
          const bv = b[this.orderCol] || '';
          return this.orderAsc
            ? String(av).localeCompare(String(bv))
            : String(bv).localeCompare(String(av));
        });
      }
      const totalCount = result.length;
      if (this.rangeBounds) {
        const [from, to] = this.rangeBounds;
        result = result.slice(from, to + 1);
      }
      if (this.expectSingle) {
        if (result.length === 0) {
          return { data: null, error: { message: 'Row not found' } };
        }
        return { data: { ...result[0] }, error: null };
      }
      if (this.expectMaybeSingle) {
        return { data: result[0] ? { ...result[0] } : null, error: null };
      }
      return { data: result.map((r) => ({ ...r })), error: null, count: totalCount };
    }

    then(resolve, reject) {
      return this._exec().then(resolve, reject);
    }
  }

  const client = {
    db,
    from(table) {
      return new QueryBuilder(table);
    },
    auth: {
      async signInWithPassword({ email, password }) {
        if (password !== 'Password123!') {
          return { data: null, error: { message: 'Invalid credentials' } };
        }
        const profile = db.profiles.find((p) => p.email === email);
        if (!profile) {
          return { data: null, error: { message: 'User not found' } };
        }
        return {
          data: {
            user: { id: profile.id, email: profile.email },
            session: {
              access_token: `token:${profile.id}`,
              refresh_token: `refresh:${profile.id}`,
              expires_at: 9999999999,
            },
          },
          error: null,
        };
      },
      async getUser(token) {
        if (!token.startsWith('token:')) {
          return { data: { user: null }, error: { message: 'Invalid token' } };
        }
        const id = token.slice(6);
        const profile = db.profiles.find((p) => p.id === id);
        if (!profile) {
          return { data: { user: null }, error: { message: 'User not found' } };
        }
        return { data: { user: { id: profile.id, email: profile.email } }, error: null };
      },
      admin: {
        async createUser({ email, user_metadata }) {
          const id = crypto.randomUUID();
          return {
            data: { user: { id, email, user_metadata } },
            error: null,
          };
        },
      },
    },
  };

  return client;
}
