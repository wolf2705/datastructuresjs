
const Stack = require('../src/Stack');
// import Stack from '../src/Stack';
describe('Stack', () => {
    let stack;

    beforeEach(() => {
        stack = new Stack();
    });

    test('should be created empty', () => {
        expect(stack.size()).toBe(0);
        expect(stack.hasElements()).toBe(false);
    });

    test('push should add elements', () => {
        stack.push(1);
        stack.push(2);

        expect(stack.size()).toBe(2);
        expect(stack.last()).toBe(2);
    });

    test('pop should remove last element', () => {
        stack.push(1);
        stack.push(2);

        expect(stack.pop()).toBe(2);
        expect(stack.pop()).toBe(1);
    });

    test('pop should return falsse when empty', () => {
        expect(stack.pop()).toBe(false);
    });

    test('clear should empty stack', () => {
        stack.push(1);
        stack.push(2);

        stack.clear();

        expect(stack.size()).toBe(0);
        expect(stack.hasElements()).toBe(false);
    });

    test('print should return string', () => {
        stack.push(1);
        stack.push(2);

        expect(stack.print()).toBe('1,2');
    });

});
