import { useState } from 'react';
import './Level.css';

interface LevelProps {
	onAddAbove: () => void;
	isBuilding?: boolean;
	isQueued?: boolean;
}

function Level({
	onAddAbove,
	isBuilding = false,
	isQueued = false,
}: LevelProps) {
	const [isHovered, setIsHovered] = useState(false);

	const levelClass = [
		'level',
		isBuilding && 'level--building',
		isQueued && 'level--queued',
	]
		.filter(Boolean)
		.join(' ');

	return (
		<div className="level-wrapper">
			{(isBuilding || isQueued) && (
				<div className="level-progress-bar-track">
					{isBuilding && <div className="level-progress-bar" />}
				</div>
			)}
			<div
				className={levelClass}
				onMouseEnter={() => setIsHovered(true)}
				onMouseLeave={() => setIsHovered(false)}
			>
				{isHovered && (
					<button
						className="level-add-btn"
						onClick={(e) => {
							e.stopPropagation();
							onAddAbove();
						}}
					>
						+
					</button>
				)}
				{isBuilding && <div className="level-build-fill" />}
				<div className="window"></div>
			</div>
		</div>
	);
}

export default Level;
