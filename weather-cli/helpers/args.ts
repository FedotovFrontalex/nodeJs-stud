const getArgs = (args: string[]) => {
	const res: Record<string, string | boolean> = {};

	const [ executer, file, ...rest ] = args;

	rest.forEach((value, index, array) => {
		if (value.charAt(0) === '-') {
			if (index === array.length - 1) {
				res[ value.substring(1) ] = true;
			} else if (array[ index + 1 ]?.charAt(0) !== '-') {
				res[ value.substring(1) ] = array[ index + 1 ] as string;
			} else {
				res[ value.substring(1) ] = true;
			}
		}
	});

	return res;
}

export { getArgs }