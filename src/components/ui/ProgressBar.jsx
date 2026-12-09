import DynamicIcon from './DynamicIcon';

export default function ProgressBar({ label, value, icon }) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="flex items-center gap-3 font-medium text-white">
          <DynamicIcon name={icon} colored className="text-xl" />
          {label}
        </span>
        <span className="text-muted">{value}%</span>
      </div>
      <div className="h-2 rounded-full bg-line">
        <div
          className="h-2 rounded-full bg-gradient-to-r from-primary to-indigo-400"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}
