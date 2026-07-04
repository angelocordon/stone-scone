import { useState } from 'react';
import Level from '../Level';
import './Tower.css';

const BUILD_DURATION_MS = 10_000;

function Tower() {
	const [levels, setLevels] = useState<string[]>([crypto.randomUUID()]);
	const [buildingIds, setBuildingIds] = useState<Set<string>>(new Set());

	function addLevelAbove(index: number) {
		const newId = crypto.randomUUID();

		setLevels((prev) => {
			const next = [...prev];
			next.splice(index, 0, newId);
			return next;
		});

		setBuildingIds((prev) => new Set(prev).add(newId));

		setTimeout(() => {
			setBuildingIds((prev) => {
				const next = new Set(prev);
				next.delete(newId);
				return next;
			});
		}, BUILD_DURATION_MS);
	}

	return (
		<div className="tower">
			{levels.map((id, i) => (
				<Level key={id} onAddAbove={() => addLevelAbove(i)} isBuilding={buildingIds.has(id)} />
			))}
		</div>
	);
}

export default Tower;
