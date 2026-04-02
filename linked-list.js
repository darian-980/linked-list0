function LinkedList() {
    let head = null;
    let tail = null;

    function append(value) {
        const newnode = createNode();
        newnode.value = value;
        if (head === null) {
            head = newnode;
        }
        if (tail !== null) {
            tail.nextNode = newnode;
        }
        tail = newnode;
        console.log("appending:", value)
    }

    function prepend(value) {
        const newnode = createNode();
        newnode.value = value;
        if (tail === null) {
            tail = newnode;
        }
        if (head !== null) {
            newnode.nextNode = head;
        }
        head = newnode;

    }

    function return_head() {
        if (head === null) {
            return undefined;
        }
        return head.value;
    }

    function return_tail() {
        if (tail === null) {
            return undefined;
        }
        return tail.value;
    }

    // THIS FUNCTION WILL BE USED FOR ITERATING THROUGH THE LINKED LIST, IT PERFORMS CALLBACKS FOR WHATEVER TASK YOU ASK IT TO
    function iterate(node, nextIteration, nullIteration) { //not returned so that it cannot be called manually
        if (head === null) {
            return undefined
        }
        nextIteration(node); // call this once every iteration to perform a specific task
        if (node.nextNode === null) {
            nullIteration(node); // call this if the next node is null
        }
        else {
            iterate(node.nextNode, nextIteration, nullIteration)
        }
        // return node.value;
    }

    function toString() {
        printString = "";

        function nextIteration(node) {
            printString += "(" + node.value + ") -> "; // does this every recursive iteration
        }

        function nullIteration(node) {
            printString += "null"; // when there is no more nodes, do this
        }


        // return iterate(head)
        iterate(head, nextIteration, nullIteration);
        return printString;


    }

    return { head, tail, append, prepend, return_head, return_tail, toString };
}

function createNode() {
    let value = null;
    let nextNode = null;

    return { value, nextNode };
}


const linked1 = LinkedList();
linked1.prepend("test");
linked1.append(1);
linked1.append(7);
linked1.append(4);
linked1.append(6);
linked1.prepend(32);
linked1.append(3);
linked1.append(2);
linked1.append(3);
linked1.prepend(44);

console.log("head: " + linked1.return_head())
console.log("tail: " + linked1.return_tail())
console.log(linked1.toString())
// console.log()