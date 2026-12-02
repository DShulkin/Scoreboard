const Counter = (props) => {
const id = props.id
const changeScore = props.changeScore
const score = props.score

  return (
    <div className="counter">
      <button className="counter-action decrement" onClick={ () => changeScore(id, -1) }> - </button>
      <span className="counter-score">{score}</span>
      <button className="counter-action increment" onClick={ () => changeScore(id, +1) }> + </button>
    </div>
  )
}
export default Counter