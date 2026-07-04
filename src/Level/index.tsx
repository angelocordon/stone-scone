import { useState } from 'react';
import './Level.css';

interface LevelProps {
	onAddAbove: () => void;
	isBuilding?: boolean;
}

function Level({ onAddAbove, isBuilding = false }: LevelProps) {
	const [isHovered, setIsHovered] = useState(false);

	return (
		<div className="level-wrapper">
			{isBuilding && (
				<div className="level-progress-bar-track">
					<div className="level-progress-bar" />
				</div>
			)}
			<div
				className={`level${isBuilding ? ' level--building' : ''}`}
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
