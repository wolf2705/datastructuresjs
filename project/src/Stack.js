// export default 
function Stack() {
    let items = [];

    this.push = (element) => {
        items.push(element);
    };

    this.pop = () => {
        return this.hasElements() ? items.pop() : false;
    }

    this.hasElements = () => {
        return items[items.length - 1];
    }

}

module.exports = Stack;