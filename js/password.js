// Math.random is predictable. Values past the last full multiple of max are drawn again,
// because their remainder would favor the first characters
const randomIndex = max => {
	const range = 2 ** 32
	const limit = range - (range % max)
	const values = new Uint32Array(1)

	do {
		crypto.getRandomValues(values)
	} while (values[0] >= limit)

	return values[0] % max
}

export const generatePassword = (length, options) => {
	const uppercaseLetters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')
	const lowercaseLetters = 'abcdefghijklmnopqrstuvwxyz'.split('')
	const numbers = '0123456789'.split('')
	const specialCharacters = `'"!@#$%&*()-_=+\`[{\~^]}\\|,<.>;:/?`.split('')

	const characterTypes = [
		{ include: options.uppercase, characters: uppercaseLetters },
		{ include: options.lowercase, characters: lowercaseLetters },
		{ include: options.numbers, characters: numbers },
		{ include: options.special, characters: specialCharacters }
	]

	let validCharacters = characterTypes.filter(type => type.include).flatMap(type => type.characters)

	if (validCharacters.length === 0) return ''

	let password = ''

	for (let i = 0; i < length; i++) {
		password += validCharacters[randomIndex(validCharacters.length)]
	}

	return password
}
