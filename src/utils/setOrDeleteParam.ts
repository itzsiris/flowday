interface Props {
	url: URLSearchParams;
	paramName: string;
	value: string | null | undefined;
	exclusionParam?: string;
}

const setOrDeleteParam = ({ url, paramName, value, exclusionParam }: Props) => {
	if (!value) {
		url.delete(paramName);
		return;
	}
	if (value !== exclusionParam) {
		url.set(paramName, value);
	} else {
		url.delete(paramName);
	}
};

export default setOrDeleteParam;
