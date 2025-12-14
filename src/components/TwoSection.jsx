import { ways } from '../data'
import WayToLearn from "./WayToLern"

export default function TwoSection() {
  return (
    <section>
              <h3>наш підхід до навчання</h3>
    
              <ul>
                <WayToLearn 
                 title={ways[0].title} 
                 diskription={ways[0].diskription} /> 
    
                <WayToLearn {...ways[1]}/>
              </ul>
            </section>
  )
}