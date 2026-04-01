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


    function toString() {
        printString = "";

        function iterate(node) {
            if (head === null) {
                return undefined
            }
            printString += "(" + node.value + ") -> ";
            if (node.nextNode === null) {
                printString += "null";
            }
            else {
                iterate(node.nextNode)
            }
            // return node.value;
        }
        // return iterate(head)
        iterate(head);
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

// console.log(linked1.return_head())
// console.log(linked1.return_tail())
console.log(linked1.toString())
// console.log()