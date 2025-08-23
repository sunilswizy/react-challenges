import {useRef} from "react";

const Accordion = ({title, content, isOpen, setIsOpen}) => {
	const contentRef = useRef(null);

	return (
		<div className="w-full border border-gray-50">
			<div className="flex justify-between items-center px-4 py-2 bg-gray-100 hover:bg-gray-200">
				<h4>{title}</h4>
				<button
					id="accordion-header"
					aria-controls="accordion-panel"
					aria-expanded={isOpen}
					className="bg-white w-5 h-10 flex items-center justify-center text-black"
					onClick={() => setIsOpen((prev) => !prev)}>
					{isOpen ? "-" : "+"}
				</button>
			</div>
			<div
				id="accordion-panel"
				role="region"
				ref={contentRef}
				className="overflow-hidden transition-all duration-300 ease-in-out"
				style={{
					maxHeight: isOpen ? contentRef.current?.scrollHeight + "px" : "0px",
					opacity: isOpen ? 1 : 0,
				}}>
				<div className="px-4 py-2 bg-white border-t">{content}</div>
			</div>
		</div>
	);
};

export default Accordion;
