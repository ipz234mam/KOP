import React from 'react';
import { Controller } from 'react-hook-form';
import { Timer } from 'lucide-react';

/**
 * Компонент форми конфігурації гри.
 * 
 * @param {Object} props - Властивості компонента
 * @param {Object} props.control - Об'єкт керування формою від react-hook-form
 * @returns {JSX.Element}
 */
export default function ConfigForm({ control }) {
  return (
    <div style={{
      maxWidth: 420,
      margin: '0 auto',
      textAlign: 'left',
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem',
    }}>
      <div>
        <label
          htmlFor="diskCount"
          style={{
            color: 'var(--text-secondary)',
            fontSize: '0.9rem',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            display: 'block',
            marginBottom: 6,
          }}
        >
          Кількість дисків
        </label>
        <Controller
          name="diskCount"
          control={control}
          render={({ field }) => (
            <select
              id="diskCount"
              {...field}
              style={{
                width: '100%',
                padding: '12px 16px',
                borderRadius: 'var(--radius-sm, 8px)',
                border: '2px solid rgba(255,255,255,0.08)',
                background: 'rgba(15, 15, 26, 0.6)',
                color: 'var(--text-primary, #e8e8f0)',
                fontSize: '1rem',
                fontFamily: 'inherit',
                cursor: 'pointer',
                outline: 'none',
                appearance: 'none',
              }}
            >
              {[3, 4, 5, 6, 7].map((n) => (
                <option key={n} value={n}>{n} дисків</option>
              ))}
            </select>
          )}
        />
      </div>

      <div>
        <Controller
          name="timed"
          control={control}
          render={({ field }) => (
            <label style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              cursor: 'pointer',
              padding: '12px 16px',
              borderRadius: 'var(--radius-sm, 8px)',
              border: '2px solid rgba(255,255,255,0.08)',
              background: 'rgba(15, 15, 26, 0.4)',
              transition: '0.3s',
            }}>
              <input
                type="checkbox"
                checked={!!field.value}
                onChange={(e) => field.onChange(e.target.checked)}
                style={{ width: 20, height: 20, accentColor: 'var(--accent-primary, #6c63ff)', cursor: 'pointer' }}
              />
              <span style={{ color: 'var(--text-primary, #e8e8f0)', fontSize: '1rem', fontWeight: 500, display: 'flex', alignItems: 'center', gap: 6 }}>
                <Timer size={18} />
                Грати на час
              </span>
            </label>
          )}
        />
      </div>
    </div>
  );
}
