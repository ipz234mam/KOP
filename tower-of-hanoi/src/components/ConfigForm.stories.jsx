import React from 'react';
import { useForm } from 'react-hook-form';
import ConfigForm from './ConfigForm';

export default {
  title: 'Components/ConfigForm',
  component: ConfigForm,
  parameters: {
    layout: 'centered',
  },
};

const Template = (args) => {
  const { control } = useForm({
    defaultValues: {
      diskCount: args.diskCount || 3,
      timed: args.timed || false,
    },
  });
  return (
    <div style={{ padding: '2rem', background: '#0f0f1a', borderRadius: '12px', minWidth: '450px' }}>
      <ConfigForm control={control} {...args} />
    </div>
  );
};

export const Default = Template.bind({});
Default.args = {
  diskCount: 3,
  timed: false,
};

export const ManyDisks = Template.bind({});
ManyDisks.args = {
  diskCount: 7,
  timed: false,
};

export const TimedMode = Template.bind({});
TimedMode.args = {
  diskCount: 5,
  timed: true,
};
