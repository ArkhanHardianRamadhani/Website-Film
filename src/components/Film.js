import { Card, Container, Row, Col, Image } from "react-bootstrap";
import DanurImage from "../assets/images/trending/Danur.jpg";
import KemahTerlarangImage from "../assets/images/trending/KemahTerlarang.jpg";
import LamporImage from "../assets/images/trending/Lampor.jpg";
import PetakaGunungGedeImage from "../assets/images/trending/PetakaGunungGede.jpg";
import KKNDesaPenariImage from "../assets/images/images/KKNDesaPenari.jpg";
import JailangkungImage from "../assets/images/images/Jailangkung.jpg";

const Film = () => {
  return (
    <div>
      <Container>
        <br />
        <h1 className="text-white">LIST FILM</h1>
        <br />
        <Row>
          <Col md={4} className="movieWrapper" id="film">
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
                src={KemahTerlarangImage}
                alt="Kemah Terlarang Movies"
                className="images"
              />
              <div className="bg-dark">
                <div className="p-2 m-1 text-white">
                  <Card.Title className="text-center">
                    Kemah Terlarang
                  </Card.Title>
                  <Card.Text className="text-left">
                    This is a horror film about a group of teens uncovering
                    terrifying secrets after camping in a forbidden forest
                    haunted by dark, unseen forces.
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
              <Image src={LamporImage} alt="Lampor Movies" className="images" />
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
                src={JailangkungImage}
                alt="Jailangkung Movies"
                className="images"
              />
              <div className="bg-dark">
                <div className="p-2 m-1 text-white">
                  <Card.Title className="text-center">Jailangkung</Card.Title>
                  <Card.Text className="text-left">
                    This is a supernatural thriller about a mysterious ritual
                    that summons restless spirits, leading a family to uncover
                    dark secrets from their haunted past.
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
                src={KKNDesaPenariImage}
                alt="Qodrat Movies"
                className="images"
              />
              <div className="bg-dark">
                <div className="p-2 m-1 text-white">
                  <Card.Title className="text-center">
                    KKn Desa Penari
                  </Card.Title>
                  <Card.Text className="text-left">
                    This is a horror film about college students facing dark
                    forces after uncovering a sinister secret hidden deep within
                    a remote and cursed village.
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
};

export default Film;
