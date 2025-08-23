import {useState} from "react";
import "./App.css";
import Accordion from "./components/accordian.component";

function App() {
	const [openIdx, setOpenIdx] = useState(null);

	const items = [
		{title: "What is React?", content: "React is a JavaScript library."},
		{title: "What is Tailwind CSS?", content: "Tailwind is a CSS framework."},
		{title: "What is an Accordion?", content: "Expandable list of items."},
	];

	const toggleOpen = (idx) => {
		if (openIdx == idx) {
			setOpenIdx(null);
		} else {
			setOpenIdx(idx);
		}
	};

	return (
		<div className="h-80 p-20 bg-amber-200" role="presentation">
			{items.map((item, idx) => {
				return (
					<Accordion
						isOpen={openIdx === idx}
						setIsOpen={() => toggleOpen(idx)}
						title={item.title}
						key={idx}
						content={item.content}
					/>
				);
			})}
		</div>
	);
}

export default App;
