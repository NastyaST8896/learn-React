const a = {
    id: 1,
    name: 'Mark',
    age: 5,

}
const {id, ...obj} = a;


const l = {
    ...a,
    age: 6,
};

console.log(l);

function v(x, ...arr) {
    console.log(x);
    console.log(arr);
}

v(1,2,3,4,5)

const MyButton = (props) => {
    const { children, ...rest } = props;

    return (
        <button {...rest}>

        </button>
    )
}