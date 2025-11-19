interface InputProps {
  label?: string;
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  multiline?: boolean;
  rows?: number;
  className?: string;
  required?: boolean;
}

export default function Input({
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  multiline = false,
  rows = 3,
  className = '',
  required = false
}: InputProps) {
  const inputStyles = 'w-full px-4 py-2.5 rounded-lg border border-[#E8DDD3] bg-white focus:outline-none focus:ring-2 focus:ring-[#D4C5B9] focus:border-transparent transition-all';

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {label && (
        <label className="text-sm font-medium text-gray-700">
          {label}
          {required && <span className="text-[#C9ADA7] ml-1">*</span>}
        </label>
      )}
      {multiline ? (
        <textarea
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          rows={rows}
          required={required}
          className={inputStyles}
        />
      ) : (
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
          className={inputStyles}
        />
      )}
    </div>
  );
}
