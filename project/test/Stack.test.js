
const Stack = require('../src/Stack');
// import Stack from '../src/Stack';
describe('Stack', () => {
    let stack;

    beforeEach(() => {
        stack = new Stack();
    });

    // test('should be created empty', () => {
    //     expect(stack.size()).toBe(0);
    //     expect(stack.hasElements()).toBe(false);
    // });

    test('push should add elements', () => {
        stack.push(1);
        stack.push(2);

        expect(stack.size()).toBe(2);
        expect(stack.last()).toBe(2);
    });

});
