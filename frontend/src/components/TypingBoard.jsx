import React from 'react';
import { useForm } from 'react-hook-form';

const TypingBoard = ({ onSend }) => {
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = (data) => {
    if (data.prompt.trim()) {
      onSend(data.prompt);
      reset(); // Clears the input automatically
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="p-4 m-3 border-[#1e293b] rounded-4xl bg-[#020617] z-50 flex gap-3">
      <input 
        {...register("prompt")} 
        className="flex-1 bg-gray-900 text-gray-100 p-3 rounded-3xl border border-gray-700 focus:border-gray-500 transition-all outline-none"
        placeholder="Ask Anything..."
      />
      <button type="submit" className="bg-[#0891b2]text-gray-200 px-3 rounded-3xl font-medium hover:bg-[#067a96] transition-colors">
        Send
      </button>
    </form>
  );
};

export default TypingBoard;