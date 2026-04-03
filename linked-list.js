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

    function pop() {
        if (head === null) {
            return undefined;
        }
        const oldHead = head.value;
        // console.log("old head: " + oldHead)
        head = head.nextNode;
        // console.log("new head " + head.value)
        return oldHead;
    }



    // THIS FUNCTION WILL BE USED FOR ITERATING THROUGH THE LINKED LIST, IT PERFORMS CALLBACKS FOR WHATEVER TASK YOU ASK IT TO
    function iterate(node, nextIteration, nullIteration = () => { }) {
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

    function size() {
        let totalSize = 0;

        function nextIteration(node) {
            totalSize++;
        }

        iterate(head, nextIteration);
        return totalSize;
    }

    function findIndex(value) {
        let index = 0;

        function nextIteration(node) {
            if (value === node.value) {
                throw { value: index }
            }
            index++;
        }
        try {
            iterate(head, nextIteration);
        } catch (e) {
            return e.value;
        };

        return -1;
    }

    function contains(value) {

        function nextIteration(node) {
            if (value === node.value) {
                throw { value: true }
            }
        }
        try {
            iterate(head, nextIteration);
        } catch (e) {
            return e.value;
        };

        return false;

    }

    function at(index) {
        let indexCount = 0;

        function nextIteration(node) {
            if (indexCount === index) {
                // console.log(indexCount, index)
                throw { value: node.value } // we have to do this instead of return because return won't end the recursive function
            } else {
                indexCount++;
            }
        }

        try {
            iterate(head, nextIteration);
        } catch (e) {
            return e.value;
        };

        return undefined; //return undefined if the try catch fails (the index provided is larger than the linked list)

    }

    return { head, tail, append, prepend, return_head, return_tail, toString, size, at, pop, contains, findIndex }; // iterate() not returned so that it cannot be called manually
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
console.log("linkedlist size: " + linked1.size());

const index = 3;
console.log("linkedlist index " + index + ": " + linked1.at(index));
console.log("popping head..old head is " + linked1.pop())

const containsValue = 2
console.log("does list contain " + containsValue + "?: " + linked1.contains(containsValue))

console.log(linked1.toString())
console.log(linked1.findIndex(32))
// console.log()