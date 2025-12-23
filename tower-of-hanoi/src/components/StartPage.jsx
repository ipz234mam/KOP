import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import '../styles/StartPage.css';
import ConfigForm from './ConfigForm';

const schema = yup.object().shape({
  diskCount: yup.number().min(3).max(7).required(),
  timed: yup.boolean().default(false),
});

function StartPage({ setCurrentPage, settings, setSettings }) {
  const { control, handleSubmit } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      diskCount: settings?.diskCount ?? 3,
      timed: !!settings?.timed,
    },
  });

  const onSubmit = (data) => {
    setSettings({
      diskCount: Number(data.diskCount),
      timed: !!data.timed,
    });
    setCurrentPage('game');
  };

  return (
    <div className="start-page">
      <h1>Ханойські башти</h1>
      <ConfigForm control={control} />
      <div style={{ marginTop: 20 }}>
        <button className="button" onClick={handleSubmit(onSubmit)}>
          Почати гру
        </button>
      </div>
    </div>
  );
}

export default StartPage;