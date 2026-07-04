import { useState } from 'react';
import './App.css';
import Tower from '../Tower';
import Workers from '../Workers';

function App() {
	const [resources, setResources] = useState({ stone: 0, wood: 0 });

	function handleTripComplete() {
		setResources((prev) => ({
			stone: prev.stone + 5,
			wood: prev.wood + 5,
		}));
	}

	function handleSpendResources(stone: number, wood: number): boolean {
		if (resources.stone < stone || resources.wood < wood) return false;
		setResources((prev) => ({
			stone: prev.stone - stone,
			wood: prev.wood - wood,
		}));
		return true;
	}

	return (
		<div className="world">
			<div className="resources">
				<span>🪨 Stone: {resources.stone}</span>
				<span>🪵 Wood: {resources.wood}</span>
			</div>
			<div className="overworld">
				<Tower resources={resources} onSpendResources={handleSpendResources} />
				<Workers onTripComplete={handleTripComplete} />
			</div>

			<div className="ground"></div>
		</div>
	);
}

export default App;
