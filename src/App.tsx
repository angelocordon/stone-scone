import './App.css';
import Tower from './Tower';
import Workers from './Workers';

function App() {
	return (
		<div className="world">
			<div className="overworld">
				<Tower />
				<Workers />
			</div>

			<div className="ground"></div>
		</div>
	);
}

export default App;
