import React, { useRef, useState, useEffect } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Link from 'next/link'

export const Skills = ({ title, cards }) => {
	return (
		<div id="skills" className="bg-secondary py-5 px-5">
			<div className="container">
				<h1 className="text-primary fw-bold">{title}</h1>
				<div className="d-flex flex-row flex-wrap justify-content-center">
					{cards.map((value, index) => (
						<Card
							key={index}
							title={value.title}
							description={value.description}
							link={value.link} />
					))}
				</div>
			</div>
		</div>
	);
}



export const Projects = ({ title, cards }) => {
	const carouselRef = useRef(null);
	const [canScrollLeft, setCanScrollLeft] = useState(false);
	const [canScrollRight, setCanScrollRight] = useState(true);

	const checkArrows = () => {
		const el = carouselRef.current;
		if (!el) return;
		setCanScrollLeft(el.scrollLeft > 0);
		setCanScrollRight(el.scrollLeft + el.offsetWidth < el.scrollWidth - 1);
	};

	useEffect(() => {
		const el = carouselRef.current;
		if (!el) return;
		el.addEventListener("scroll", checkArrows);
		checkArrows();
		return () => el.removeEventListener("scroll", checkArrows);
	}, []);

	const scroll = (direction) => {
		carouselRef.current.scrollBy({ left: direction * 340, behavior: "smooth" });
	};

	return (
		<div id="projects" className="bg-primary py-5 px-5 position-relative">
			<div className="container">
				<h1 className="text-light fw-bold">{title}</h1>

				{/* Left arrow */}
				{canScrollLeft && (
					<button className="scroll-btn left" onClick={() => scroll(-1)}>
						&#8592;
					</button>
				)}

				{/* Right arrow */}
				{canScrollRight && (
					<button className="scroll-btn right" onClick={() => scroll(1)}>
						&#8594;
					</button>
				)}

				<div
					ref={carouselRef}
					className="d-flex flex-nowrap overflow-auto py-3 gap-3 scroll-smooth"
					style={{ scrollbarWidth: "none" }}
				>
					{cards.map((value, index) => (
						<div
							key={index}
							style={{
								flex: "0 0 auto",
								minWidth: "400px",
								height: "650px", // fixed height for all cards
								display: "flex",
							}}
						>
							<Card
								title={value.title}
								description={value.description}
								icons={value.icons}
								image={value.image}
								style={{ flex: 1 }}
							/>

						</div>
					))}
				</div>

			</div>
		</div>
	);
};


export const Card = ({ title, description, icons, image, style }) => {
	const fallbackImage = "/assets/fallback.png"; // put a default image in public/projects/

	return (
		<div
			className="card py-3 px-3 mx-sm-4 my-4 card-work d-flex flex-column"
			style={{ width: "20rem", ...style }}
		>
			{image && (
				<img
					src={image}
					alt={title}
					onError={(e) => { e.target.src = fallbackImage; }}
					style={{ width: "100%", height: "250px", objectFit: "cover", borderRadius: "8px" }}
				/>
			)}
			<h4 className="text-primary mt-2">{title}</h4>
			<p className="text-dark">{description}</p>
			{icons && (
				<div className="mt-auto text-end">
					{icons.map((value, index) => (
						<Link key={index} href={value.link}>
							<a target="_blank" rel="noreferrer">
								<FontAwesomeIcon
									className="icon-style mx-1"
									icon={value.icon}
									size="2x"
								/>
							</a>
						</Link>
					))}
				</div>
			)}
		</div>
	);
};
