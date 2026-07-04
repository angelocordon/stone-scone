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

	return (
		<div className="world">
			<div className="resources">
				<span>🪨 Stone: {resources.stone}</span>
				<span>🪵 Wood: {resources.wood}</span>
			</div>
			<div className="overworld">
				<Tower />
				<Workers onTripComplete={handleTripComplete} />
			</div>

			<div className="ground"></div>
		</div>
	);
}

export default App;
