import './Workers.css';

const WORKERS = [
	{ id: 1, direction: 1 },
	{ id: 2, direction: -1 },
	{ id: 3, direction: 1 },
	{ id: 4, direction: -1 },
	{ id: 5, direction: 1 },
	{ id: 6, direction: -1 },
];

function Workers() {
	return (
		<div className="workers">
			{WORKERS.map(({ id, direction }) => (
				<div
					key={id}
					className={`worker worker--${id}`}
					style={{ '--direction': direction } as React.CSSProperties}
				/>
			))}
		</div>
	);
}

export default Workers;
