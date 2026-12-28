import './App.css';
import { useState } from 'react';
import whiteShortsleevedTshirt from './assets/whiteShortsleevedTshirt.jpg';
import blackShortsleevedTshirt from './assets/blackShortsleevedTshirt.jpg';
import blueShortsleevedTshirt from './assets/blueShortsleevedTshirt.jpg';
import whiteSleevelessTshirt from './assets/whiteSleevelessTshirt.jpg';
import blackSleevelessTshirt from './assets/blackSleevelessTshirt.jpg';
import blueSleevelessTshirt from './assets/blueSleevelessTshirt.jpg';
import trolley from './assets/trolley.jpg';

function App(){
  const [smallWhiteShortsleevedTshirtValue, setSmallWhiteShortsleevedTshirtValue] = useState(0);
  const [mediumWhiteShortsleevedTshirtValue, setMediumWhiteShortsleevedTshirtValue] = useState(0);
  const [largeWhiteShortsleevedTshirtValue, setLargeWhiteShortsleevedTshirtValue] = useState(0);
  const [smallBlackShortsleevedTshirtValue, setSmallBlackShortsleevedTshirtValue] = useState(0);
  const [mediumBlackShortsleevedTshirtValue, setMediumBlackShortsleevedTshirtValue] = useState(0);
  const [largeBlackShortsleevedTshirtValue, setLargeBlackShortsleevedTshirtValue] = useState(0);
  const [smallBlueShortsleevedTshirtValue, setSmallBlueShortsleevedTshirtValue] = useState(0);
  const [mediumBlueShortsleevedTshirtValue, setMediumBlueShortsleevedTshirtValue] = useState(0);
  const [largeBlueShortsleevedTshirtValue, setLargeBlueShortsleevedTshirtValue] = useState(0);
  const [smallWhiteSleevelessTshirtValue, setSmallWhiteSleevelessTshirtValue] = useState(0);
  const [mediumWhiteSleevelessTshirtValue, setMediumWhiteSleevelessTshirtValue] = useState(0);
  const [largeWhiteSleevelessTshirtValue, setLargeWhiteSleevelessTshirtValue] = useState(0);
  const [smallBlackSleevelessTshirtValue, setSmallBlackSleevelessTshirtValue] = useState(0);
  const [mediumBlackSleevelessTshirtValue, setMediumBlackSleevelessTshirtValue] = useState(0);
  const [largeBlackSleevelessTshirtValue, setLargeBlackSleevelessTshirtValue] = useState(0);
  const [smallBlueSleevelessTshirtValue, setSmallBlueSleevelessTshirtValue] = useState(0);
  const [mediumBlueSleevelessTshirtValue, setMediumBlueSleevelessTshirtValue] = useState(0);
  const [largeBlueSleevelessTshirtValue, setLargeBlueSleevelessTshirtValue] = useState(0);

  return (
    <div>
      <div>
            <h2>T-Shirt Store</h2>
      </div>
      <div class="img-container">
             <img src={trolley} alt="Trolley"/>
      </div>
      <div class="app-container">         
            <table>
                  <tr>
                        <th><img src={whiteShortsleevedTshirt} alt="White short sleeved t-shirt"/></th> 
                        <th><img src={blackShortsleevedTshirt} alt="Black short sleeved t-shirt"/></th> 
                        <th><img src={blueShortsleevedTshirt} alt="Blue Short sleeved t-shirt"/></th> 
                  </tr>
                  <tr>
                        <td>White</td>
                        <td>Black</td>
                        <td>Blue</td>
                  </tr>
                  <tr>
                        <td>
                              <table>
                                    <tr>
                                          <th>S</th>
                                          <th>M</th>
                                          <th>L</th>
                                    </tr>
                                    <tr>
                                          <td>
                                                <input
                                                      value={smallWhiteShortsleevedTshirtValue}
                                                      onChange={e => setSmallWhiteShortsleevedTshirtValue(e.target.value)}
                                                      type="number"
                                                />
                                          </td>
                                          <td>
                                                <input
                                                      value={mediumWhiteShortsleevedTshirtValue}
                                                      onChange={e => setMediumWhiteShortsleevedTshirtValue(e.target.value)}
                                                      type="number"
                                                />
                                          </td>
                                          <td>
                                                <input
                                                      value={largeWhiteShortsleevedTshirtValue}
                                                      onChange={e => setLargeWhiteShortsleevedTshirtValue(e.target.value)}
                                                      type="number"
                                                />
                                          </td>
                                    </tr>
                                    
                              </table>
                        </td>
                        <td>
                              <table>
                                    <tr>
                                          <th>S</th>
                                          <th>M</th>
                                          <th>L</th>
                                    </tr>
                                    <tr>
                                          <td>
                                                <input
                                                      value={smallBlackShortsleevedTshirtValue}
                                                      onChange={e => setSmallBlackShortsleevedTshirtValue(e.target.value)}
                                                      type="number"
                                                />
                                          </td>
                                          <td>
                                                <input
                                                      value={mediumBlackShortsleevedTshirtValue}
                                                      onChange={e => setMediumBlackShortsleevedTshirtValue(e.target.value)}
                                                      type="number"
                                                />
                                          </td>
                                          <td>
                                                <input
                                                      value={largeBlackShortsleevedTshirtValue}
                                                      onChange={e => setLargeBlackShortsleevedTshirtValue(e.target.value)}
                                                      type="number"
                                                />
                                          </td>
                                    </tr>
                                    
                              </table>
                        </td>
                         <td>
                              <table>
                                    <tr>
                                          <th>S</th>
                                          <th>M</th>
                                          <th>L</th>
                                    </tr>
                                    <tr>
                                          <td>
                                                <input
                                                      value={smallBlueShortsleevedTshirtValue}
                                                      onChange={e => setSmallBlueShortsleevedTshirtValue(e.target.value)}
                                                      type="number"
                                                />
                                          </td>
                                          <td>
                                                <input
                                                      value={mediumBlueShortsleevedTshirtValue}
                                                      onChange={e => setMediumBlueShortsleevedTshirtValue(e.target.value)}
                                                      type="number"
                                                />
                                          </td>
                                          <td>
                                                <input
                                                      value={largeBlueShortsleevedTshirtValue}
                                                      onChange={e => setLargeBlueShortsleevedTshirtValue(e.target.value)}
                                                      type="number"
                                                />
                                          </td>
                                    </tr>
                                    
                              </table>
                        </td>
                  </tr>
            </table>
            <table>
                  <tr>
                        <th><img src={whiteSleevelessTshirt} alt="White sleeveless t-shirt"/></th> 
                        <th><img src={blackSleevelessTshirt} alt="Black sleeveless t-shirt"/></th> 
                        <th><img src={blueSleevelessTshirt} alt="Blue sleeveless t-shirt"/></th> 
                  </tr>
                  <tr>
                        <td>White</td>
                        <td>Black</td>
                        <td>Blue</td>
                  </tr>
                  <tr>
                        <td>
                              <table>
                                    <tr>
                                          <th>S</th>
                                          <th>M</th>
                                          <th>L</th>
                                    </tr>
                                     <tr>
                                          <td>
                                                <input
                                                      value={smallWhiteSleevelessTshirtValue}
                                                      onChange={e => setSmallWhiteSleevelessTshirtValue(e.target.value)}
                                                      type="number"
                                                />
                                          </td>
                                          <td>
                                                <input
                                                      value={mediumWhiteSleevelessTshirtValue}
                                                      onChange={e => setMediumWhiteSleevelessTshirtValue(e.target.value)}
                                                      type="number"
                                                />
                                          </td>
                                          <td>
                                                <input
                                                      value={largeWhiteSleevelessTshirtValue}
                                                      onChange={e => setLargeWhiteSleevelessTshirtValue(e.target.value)}
                                                      type="number"
                                                />
                                          </td>
                                    </tr>
                              </table>
                        </td>
                        <td>
                              <table>
                                    <tr>
                                          <th>S</th>
                                          <th>M</th>
                                          <th>L</th>
                                    </tr>
                                     <tr>
                                          <td>
                                                <input
                                                      value={smallBlackSleevelessTshirtValue}
                                                      onChange={e => setSmallBlackSleevelessTshirtValue(e.target.value)}
                                                      type="number"
                                                />
                                          </td>
                                          <td>
                                                <input
                                                      value={mediumBlackSleevelessTshirtValue}
                                                      onChange={e => setMediumBlackSleevelessTshirtValue(e.target.value)}
                                                      type="number"
                                                />
                                          </td>
                                          <td>
                                                <input
                                                      value={largeBlackSleevelessTshirtValue}
                                                      onChange={e => setLargeBlackSleevelessTshirtValue(e.target.value)}
                                                      type="number"
                                                />
                                          </td>
                                    </tr>
                              </table>
                        </td>
                        <td>
                              <table>
                                    <tr>
                                          <th>S</th>
                                          <th>M</th>
                                          <th>L</th>
                                    </tr>
                                     <tr>
                                          <td>
                                                <input
                                                      value={smallBlueSleevelessTshirtValue}
                                                      onChange={e => setSmallBlueSleevelessTshirtValue(e.target.value)}
                                                      type="number"
                                                />
                                          </td>
                                          <td>
                                                <input
                                                      value={mediumBlueSleevelessTshirtValue}
                                                      onChange={e => setMediumBlueSleevelessTshirtValue(e.target.value)}
                                                      type="number"
                                                />
                                          </td>
                                          <td>
                                                <input
                                                      value={largeBlueSleevelessTshirtValue}
                                                      onChange={e => setLargeBlueSleevelessTshirtValue(e.target.value)}
                                                      type="number"
                                                />
                                          </td>
                                    </tr>
                              </table>
                        </td>
                  </tr>
            </table>
      </div>
   </div>
  )
}

export default App;