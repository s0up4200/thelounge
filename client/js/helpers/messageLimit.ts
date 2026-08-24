export function getMessageLimit(isActiveChannel: boolean, scrolledToBottom: boolean): number {
	if (!isActiveChannel) {
		return 100;
	}

	return scrolledToBottom ? 1500 : 10000;
}
