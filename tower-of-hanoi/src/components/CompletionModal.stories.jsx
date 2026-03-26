import React from 'react';
import CompletionModal from './CompletionModal';

export default {
  title: 'Components/CompletionModal',
  component: CompletionModal,
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    open: { control: 'boolean' },
    nextDisabled: { control: 'boolean' },
  },
};

const Template = (args) => (
  <div style={{ height: '400px' }}>
    <CompletionModal {...args} />
  </div>
);

export const BasicWin = Template.bind({});
BasicWin.args = {
  open: true,
  results: {
    diskCount: 3,
    moves: 7,
    duration: 15,
    passedTime: true,
    winningPeg: 2,
  },
  nextDisabled: false,
};

export const MasterWin = Template.bind({});
MasterWin.args = {
  open: true,
  results: {
    diskCount: 7,
    moves: 127,
    duration: 180,
    passedTime: true,
    winningPeg: 1,
  },
  nextDisabled: true,
};

export const SlowWin = Template.bind({});
SlowWin.args = {
  open: true,
  results: {
    diskCount: 5,
    moves: 45,
    duration: 90,
    passedTime: false,
    winningPeg: 2,
  },
  nextDisabled: false,
};
