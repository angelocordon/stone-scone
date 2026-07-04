import { useState } from 'react';
import './Level.css';

interface LevelProps {
	onAddAbove: () => void;
	isBuilding?: boolean;
	isQueued?: boolean;
	canAfford?: boolean;
}

function Level({
	onAddAbove,
	isBuilding = false,
	isQueued = false,
	canAfford = true,
}: LevelProps) {
	const [isHovered, setIsHovered] = useState(false);
	const [showError, setShowError] = useState(false);

	function handleAddClick(e: React.MouseEvent) {
		e.stopPropagation();
		if (!canAfford) {
			setShowError(true);
			setTimeout(() => setShowError(false), 2000);
			return;
		}
		onAddAbove();
	}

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
					<>
						<button
							className={`level-add-btn${!canAfford ? ' level-add-btn--unaffordable' : ''}`}
							onClick={handleAddClick}
						>
							+
						</button>
						{showError && (
							<div className="level-cost-error">Not enough resources</div>
						)}
					</>
				)}
				{isBuilding && <div className="level-build-fill" />}
				<div className="window"></div>
			</div>
		</div>
	);
}

export default Level;
