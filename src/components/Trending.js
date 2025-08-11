import { Card, Container, Row, Col, Image } from "react-bootstrap";
import DanurImage from "../assets/images/trending/Danur.jpg";
import KemahTerlarangImage from "../assets/images/trending/KemahTerlarang.jpg";
import LamporImage from "../assets/images/trending/Lampor.jpg";
import PetakaGunungGedeImage from "../assets/images/trending/PetakaGunungGede.jpg";
import QodratImage from "../assets/images/trending/Qodrat.jpg";
import SebelumIblisMenjemputImage from "../assets/images/trending/SebelumIblisMenjemput.jpg";

const Trending = () => {
    return (
      <div>
        <Container>
          <br />
          <h1 className="text-white">TRENDING MOVIES</h1>
          <br />
          <Row>
            <Col md={4} className="movieWrapper" id="trending">
              <Card className="movieImage">
                <Image src={DanurImage} alt="Danur Movies" className="images" />
                <div className="bg-dark">
                  <div className="p-2 m-1 text-white">
                    <Card.Title className="text-center">Danur</Card.Title>
                    <Card.Text className="text-left">
                      This is a horror film about a girl who discovers chilling
                      secrets hidden behind the ghostly friends haunting her
                      childhood home.
                    </Card.Text>
                    <Card.Text className="text-left">
                      Last updated 3 mins ago
                    </Card.Text>
                  </div>
                </div>
              </Card>
            </Col>
            <Col md={4} className="movieWrapper">
              <Card className="movieImage">
                <Image
                  src={SebelumIblisMenjemputImage}
                  alt="Sebelum Iblis Menjemput Movies"
                  className="images"
                />
                <div className="bg-dark">
                  <div className="p-2 m-1 text-white">
                    <Card.Title className="text-center">
                      Sebelum Iblis Menjemput
                    </Card.Title>
                    <Card.Text className="text-left">
                      This is a horror film about a young woman uncovering
                      terrifying secrets behind her family's deadly pact with
                      the devil.
                    </Card.Text>
                    <Card.Text className="text-left">
                      Last updated 3 mins ago
                    </Card.Text>
                  </div>
                </div>
              </Card>
            </Col>
            <Col md={4} className="movieWrapper">
              <Card className="movieImage">
                <Image
                  src={LamporImage}
                  alt="Lampor Movies"
                  className="images"
                />
                <div className="bg-dark">
                  <div className="p-2 m-1 text-white">
                    <Card.Title className="text-center">Lampor</Card.Title>
                    <Card.Text className="text-left">
                      This is a supernatural thriller about a deadly black
                      carriage that reappears in a village tied to the main
                      character’s dark past.
                    </Card.Text>
                    <Card.Text className="text-left">
                      Last updated 3 mins ago
                    </Card.Text>
                  </div>
                </div>
              </Card>
            </Col>
            <Col md={4} className="movieWrapper">
              <Card className="movieImage">
                <Image
                  src={LamporImage}
                  alt="Lampor Movies"
                  className="images"
                />
                <div className="bg-dark">
                  <div className="p-2 m-1 text-white">
                    <Card.Title className="text-center">Lampor</Card.Title>
                    <Card.Text className="text-left">
                      This is a supernatural thriller about a deadly black
                      carriage that reappears in a village tied to the main
                      character’s dark past.
                    </Card.Text>
                    <Card.Text className="text-left">
                      Last updated 3 mins ago
                    </Card.Text>
                  </div>
                </div>
              </Card>
            </Col>
            <Col md={4} className="movieWrapper">
              <Card className="movieImage">
                <Image
                  src={PetakaGunungGedeImage}
                  alt="Petaka Gunung Gede Movies"
                  className="images"
                />
                <div className="bg-dark">
                  <div className="p-2 m-1 text-white">
                    <Card.Title className="text-center">
                      Petaka Gunung Gede
                    </Card.Title>
                    <Card.Text className="text-left">
                      This is a horror film about a group of hikers who must
                      survive dark forces haunting a mountain cursed by ancient
                      supernatural legends.
                    </Card.Text>
                    <Card.Text className="text-left">
                      Last updated 3 mins ago
                    </Card.Text>
                  </div>
                </div>
              </Card>
            </Col>
            <Col md={4} className="movieWrapper">
              <Card className="movieImage">
                <Image
                  src={QodratImage}
                  alt="Qodrat Movies"
                  className="images"
                />
                <div className="bg-dark">
                  <div className="p-2 m-1 text-white">
                    <Card.Title className="text-center">Qodrat</Card.Title>
                    <Card.Text className="text-left">
                      This is a religious horror film about an exorcist who must
                      battle dark forces haunting a village plagued by
                      possession.
                    </Card.Text>
                    <Card.Text className="text-left">
                      Last updated 3 mins ago
                    </Card.Text>
                  </div>
                </div>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    );
}

export default Trending;