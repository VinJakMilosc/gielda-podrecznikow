import {podreczniki} from './dane.js'
   function ogloszenia(card) {
    return (
        <>
        {podreczniki.map((podrecznik, index) => (
            <div kay={index}>{podrecznik}</div>
        ))}
        </>
    )
   }

   export default ogloszenia;