import React from "react";

import styles from "./card.module.css";
import { cn } from "@/lib/utils";

type CardProps = {
	title?: string | {
		text: string;
		className?: string;
	};
	children: React.ReactNode;
	className?: string;
	elementProps?: any;
};

export default function Card(props: CardProps): React.JSX.Element {

	const {
		title,
		children,
		className = '',
		elementProps = {}
	} = props;

	const buildTitle = () => {
		if (!title) {
			return <></>;
		}

		let text: string;
		let textClassName = styles.title;

		if (typeof title == "object") {
			text = title.text;
			textClassName = title.className || '';
		} else {
			text = title;
		}

		return <h2 className={ textClassName }>{ text }</h2>
	}

	return (
		<div className={ cn(styles.container, className) } { ...elementProps }>
			{ buildTitle() }
			{ children }
		</div>
	);
}
