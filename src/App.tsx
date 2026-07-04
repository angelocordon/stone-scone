import './App.css';
import Tower from './Tower';

function App() {
	return (
		<div className="world">
			<div className="overworld">
				<Tower />
			</div>

			<div className="ground"></div>
		</div>
	);
}

export default App;
