import { useEffect, useState } from 'react';
import Level from '../Level';
import './Tower.css';

const BUILD_DURATION_MS = 10_000;
const BASE_COST = 200;
const COST_MULTIPLIER = 1.5;

interface TowerProps {
	resources: { stone: number; wood: number };
	onSpendResources: (stone: number, wood: number) => boolean;
}

function levelCost(index: number): { stone: number; wood: number } {
	const cost = Math.round(BASE_COST * Math.pow(COST_MULTIPLIER, index));
	return { stone: cost, wood: cost };
}

function Tower({ resources, onSpendResources }: TowerProps) {
	const [levels, setLevels] = useState<string[]>([crypto.randomUUID()]);
	const [currentlyBuilding, setCurrentlyBuilding] = useState<string | null>(
		null,
	);
	const [buildQueue, setBuildQueue] = useState<string[]>([]);

	// Queue processor: start the next build when nothing is building
	useEffect(() => {
		if (currentlyBuilding === null && buildQueue.length > 0) {
			const [next, ...rest] = buildQueue;
			setBuildQueue(rest);
			setCurrentlyBuilding(next);
		}
	}, [currentlyBuilding, buildQueue]);

	// Build timer: finish the current build after BUILD_DURATION_MS
	useEffect(() => {
		if (currentlyBuilding === null) return;

		const timer = setTimeout(() => {
			setCurrentlyBuilding(null);
		}, BUILD_DURATION_MS);

		return () => clearTimeout(timer);
	}, [currentlyBuilding]);

	function addLevelAbove(index: number) {
		const cost = levelCost(index);
		if (!onSpendResources(cost.stone, cost.wood)) return;

		const newId = crypto.randomUUID();

		setLevels((prev) => {
			const next = [...prev];
			next.splice(index, 0, newId);
			return next;
		});

		setBuildQueue((prev) => [...prev, newId]);
	}

	return (
		<div className="tower">
			{levels.map((id, i) => {
				const cost = levelCost(i);
				const canAfford =
					resources.stone >= cost.stone && resources.wood >= cost.wood;
				return (
					<Level
						key={id}
						onAddAbove={() => addLevelAbove(i)}
						isBuilding={currentlyBuilding === id}
						isQueued={buildQueue.includes(id)}
						canAfford={canAfford}
					/>
				);
			})}
		</div>
	);
}

export default Tower;
