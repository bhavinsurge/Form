import React from 'react';

interface RadioGroupItemProps {
  value: string;
  id: string;
}

const RadioGroupItem: React.FC<RadioGroupItemProps> = ({ value, id }) => {
  return (
    <div>
      <input type="radio" id={id} name="gender" value={value} className="mr-2" />
      <label htmlFor={id}>{value}</label>
    </div>
  );
};

export default RadioGroupItem;