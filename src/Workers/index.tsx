import './Workers.css';

const WORKERS = [
	{ id: 1, direction: 1, delay: 0 },
	{ id: 2, direction: -1, delay: 1.5 },
	{ id: 3, direction: 1, delay: 3 },
	{ id: 4, direction: -1, delay: 4.5 },
	{ id: 5, direction: 1, delay: 6 },
	{ id: 6, direction: -1, delay: 7.5 },
];

interface WorkersProps {
	onTripComplete?: () => void;
}

function Workers({ onTripComplete }: WorkersProps) {
	return (
		<div className="workers">
			{WORKERS.map(({ id, direction, delay }) => (
				<div
					key={id}
					className="worker"
					style={
						{
							'--direction': direction,
							'--delay': `${delay}s`,
						} as React.CSSProperties
					}
					onAnimationIteration={onTripComplete}
				/>
			))}
		</div>
	);
}

export default Workers;
