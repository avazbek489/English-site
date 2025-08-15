export default function ProgressBar({ value = 0 }) {
    return (
        <div className="w-full">
            <progress
                className="progress progress-primary w-full"
                value={value}
                max="100"
            />
            <div className="text-xs text-slate-500 mt-1">{Math.round(value)}%</div>
        </div>
    );
}
