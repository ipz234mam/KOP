import React from 'react';
import { Controller } from 'react-hook-form';

export default function ConfigForm({ control }) {
  return (
    <div style={{ maxWidth: 480, margin: '0 auto', textAlign: 'left' }}>
      <div style={{ marginBottom: 12 }}>
        <label htmlFor="diskCount" style={{ fontWeight: 'bold' }}>Кількість дисків</label>
        <Controller
          name="diskCount"
          control={control}
          render={({ field }) => (
            <select id="diskCount" {...field} style={{ display: 'block', marginTop: 6, padding: 8, borderRadius: 6 }}>
              {[3,4,5,6,7].map(n => <option key={n} value={n}>{n}</option>)}
            </select>
          )}
        />
      </div>

      <div style={{ marginBottom: 12 }}>
        <Controller
          name="timed"
          control={control}
          render={({ field }) => (
            <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <input type="checkbox" checked={!!field.value} onChange={e => field.onChange(e.target.checked)} />
              <span>Грати на час</span>
            </label>
          )}
        />
      </div>
    </div>
  );
}
