// import BaseContainer from "@/components/common/container/BaseContainer";
// import Meta from "@/components/meta/Meta";
// import { getStorageFiles } from "@/data/api/storage-files";
// import { StorageFile } from "@/data/model/storage-file";
// import { GetServerSideProps } from "next";
// import React from "react";
// import { Row, Col, Button, Card } from "react-bootstrap";
// import { NextPageWithLayout } from "../_app";

// type AboutUsProps = {
//   productBanner: StorageFile[];
// };

// const AboutUs: NextPageWithLayout<AboutUsProps> = ({ productBanner }) => {
//   return (
//     <section>
//       <Meta
//         title={`ELectron World | About Us`}
//         content={`Learn more about Electron World Ltd, a leading multi-brand retail hub in Abuja, Nigeria specializing in high-quality electronics and general wares.`}
//       />
//       <BaseContainer>
//         <Row className="py-5">
//           <Col md="6">
//             <Row>
//               <Col md="12">
//                 <Card className="rounded-0">
//                   <Card.Body className="py-0 px-0">
//                     {/*eslint-disable-next-line @next/next/no-img-element*/}
//                     <img
//                       src={
//                         productBanner.length > 0
//                           ? productBanner[0].image_url
//                           : ""
//                       }
//                       alt="cake"
//                       className="img-fluid"
//                     />
//                   </Card.Body>
//                 </Card>
//               </Col>
//             </Row>
//           </Col>
//           <Col md="6">
//             <h1 className="ft-24 fw-bold text-uppercase text-center text-danger mb-2">
//               Who Are We
//             </h1>
//             <h1 className="ft-24 fw-bold text-dark text-center mt-3 mb-3">
//               About Electron World Ltd is a leading multi-brand retail hub in Abuja,
//               Nigeria. We are specializing in the sale and distribution of high-quality electronics,
//               technology, industrial machinery, and premium foreign-used items.
//               Since its founding in 2016, the company has grown into a trusted destination for
//               individuals and businesses seeking reliable technology at competitive prices.
//             </h1>
//             <div>
//               <p className="text-justify ft-14 fw-normal text-color-b94 mt-2 mb-3">
//                 Who we are? Electron World Ltd is a leading multi-brand retail hub in Abuja and Ikeja,
//                 Nigeria
//               </p>
//               <p className="text-justify ft-14 fw-normal text-color-b94 mt-2 mb-3">
//                 Located in the heart of Gwarinpa, Abuja, Electron World Ltd. 
//                 serves as a bridge between world class technology and the local market. 
//                 We pride ourselves on offering a diverse inventory that ranges
//                 from the latest smart home appliances to heavy-duty work tools and
//                 high-performance industrial machines.
//               </p>
//               <p className="text-justify ft-14 fw-normal text-color-b94 mt-2 mb-3">
//                 Our Product Offerings
//                 We provide an extensive selection of both brand-new and UK-used (foreign-used) items, ensuring every customer finds a solution that fits their budget:
//                   - Home & Office Electronics: Smart TVs (4K/OLED), sound systems, refrigerators, air conditioners, and kitchen appliances.
//                   - Computing & Mobile: Laptops, tablets, and essential digital accessories.
//                   - Industrial & Work Tools: Specialized machinery, power tools, and industrial washing/drying equipment.
//                   - Power Solutions: Solar systems, inverters, and lithium-ion batteries to tackle energy challenges.
//                   - General Wares: High-quality furniture, sofas, and household items.
//               </p>
//               <p className="text-justify ft-14 fw-normal text-color-b94 mt-2 mb-3">
//                 **Our Mission**
//                 Our mission is to empower families and businesses in Abuja and beyond by providing affordable access to the technology and equipment they need to stay productive, entertained, and efficient.
                
//                 Why Choose Electron World Ltd.?
//                 - Quality Assurance: Every item, including our foreign-used stock, undergoes rigorous testing to meet high performance standards.
//                 - Warranty & Support: We stand by our products, offering service and replacement warranties on most electronics to ensure peace of mind.
//                 - Nationwide Delivery: While based in Abuja, we offer nationwide delivery services to get our products to your doorstep anywhere in Nigeria.
//                 - Flexible Options: Through our "Buy-Sell-Swap" program, customers can upgrade their current devices for newer models seamlessly.
                
//                 Visit Us
//                 Experience the best in electronics and general wares at our Abuja showrooms:
//                 - Headquarters: Suite A06-A07, Gostu Plaza, First Avenue, Gwarinpa, Abuja (Beside Oando Fuel Station).
//                 - Branch Office: Chiraph Plaza, First Avenue, Gwarimpa, Abuja (Beside Crumbles Supermarket).
//                 - Ikeja Branch: G12 Ikeja Town Square, Obafemi Awolowo Way, Ikeja, Lagos.
//               </p>
//             </div>
//           </Col>
//         </Row>
//         <Row>
//           <Col md="6">
//             <h1 className="ft-20 text-danger mt-3 mb-3 text-center ">
//               ELECTRON WORLD NIGERIA
//             </h1>
//             <h2 className="ft-30 text-dark mt-3 mb-3 text-center ">
//               HOME OF WARES
//             </h2>
//           </Col>
//           <Col md="6">
//             <Row>
//               <Col md="6" sm="6" xs="6">
//                 <h1 className="ft-18 fw-normal text-danger text-center mt-2 mb-3">
//                   OUR OUTLETS
//                 </h1>
//                 <p className="text-center ft-14 fw-normal text-color-b94 min-height-150">
//                   Electron World Ltd has multiple outlets in Abuja and Lagos to serve you better,
//                   providing easy access to our wide range of foreign-used and new products.
//                 </p>
//                 <Row>
//                   <Col md={{ span: 8, offset: 4 }}>
//                     <Button variant="danger" className="rounded-0">
//                       <span className="ft-16 ft-normal">Read More</span>
//                     </Button>
//                   </Col>
//                 </Row>
//               </Col>
//               <Col md="6" sm="6" xs="6">
//                 <h1 className="ft-18 fw-normal text-danger text-center mt-2 mb-3">
//                   OUR PRODUCTS
//                 </h1>
//                 <p className="text-center ft-14 fw-normal text-color-b94 min-height-150">
//                   We offer almost every category of electronics and general wares including smart TVs,
//                   home appliances, industrial machinery, power solutions, and much more.
//                 </p>
//                 <Row>
//                   <Col md={{ span: 8, offset: 4 }}>
//                     <Button
//                       variant="danger"
//                       className="rounded-0"
//                       href="/products/sweets"
//                     >
//                       <span className="ft-16 ft-normal">Read More</span>
//                     </Button>
//                   </Col>
//                 </Row>
//               </Col>
//             </Row>
//           </Col>
//         </Row>

//         <Row className="py-5 border-bottom">
//           <Col md="6">
//             <h1 className="ft-17 text-danger mt-3 mb-3 text-center ">
//               Our Mission
//             </h1>
//             <h2 className="ft-22 text-dark mt-2 mb-2 text-center ">
//               To provide global quality products in a hospitable environment
//             </h2>
//             <p className="ft-16 fw-normal text-color-b94 mb-3 text-center ">
//               Our mission is to provide global quality food in a very hospitable
//               environment. Entertaining our customers in a very friendly
//               atmosphere with efficient service is the key to our success.
//             </p>
//           </Col>
//           <Col md="6">
//             <Row>
//               <Col md="6" sm="6" xs="6">
//                 <h1 className="ft-30 fw-bold text-dark text-center mt-2 mb-2">
//                   2016
//                 </h1>
//                 <p className="text-center ft-18 fw-normal text-color-b94 text-uppercase">
//                   Founding Year
//                 </p>
//               </Col>
//               <Col md="6" sm="6" xs="6">
//                 <h1 className="ft-30 fw-bold text-dark text-center mt-2 mb-2">
//                   3
//                 </h1>
//                 <p className="text-center ft-18 fw-normal text-color-b94 text-uppercase">
//                   Outlets
//                 </p>
//               </Col>
//             </Row>
//             <Row>
//               <Col md="6" sm="6" xs="6">
//                 <h1 className="ft-30 fw-bold text-dark text-center mt-2 mb-2">
//                   20
//                 </h1>
//                 <p className="text-center ft-18 fw-normal text-color-b94 text-uppercase">
//                   Categories
//                 </p>
//               </Col>
//               <Col md="6" sm="6" xs="6">
//                 <h1 className="ft-30 fw-bold text-dark text-center mt-2 mb-2">
//                   100000
//                 </h1>
//                 <p className="text-center ft-18 fw-normal text-color-b94 text-uppercase">
//                   HAPPY FOLLOWERS
//                 </p>
//               </Col>
//             </Row>
//           </Col>
//         </Row>
//       </BaseContainer>
//     </section>
//   );
// };

// export const getServerSideProps: GetServerSideProps = async (ctx) => {
//   try {
//     const homeBannerUrl = `?type=home_banner`;

//     const homeBannerRes = await getStorageFiles(homeBannerUrl);

//     const productBanner = homeBannerRes.data.data;

//     return { props: { productBanner } };
//   } catch (error) {
//     console.error("Error fetching about us data:", error);
//     return {
//       notFound: true,
//     };
//   }
// };

// export default AboutUs;

import BaseContainer from "@/components/common/container/BaseContainer";
import Meta from "@/components/meta/Meta";
import { Row, Col, Button, Card } from "react-bootstrap";
import { NextPageWithLayout } from "../_app";

type AboutUsProps = {
  productBanner: { image_url: string }[];
};

const AboutUs: NextPageWithLayout<AboutUsProps> = ({ productBanner }) => {
  return (
    <section>
      <Meta
        title={`Electron World | About Us`}
        content={`Learn more about Electron World Ltd, a leading multi-brand retail hub in Abuja, Nigeria specializing in high-quality electronics and general wares.`}
      />
      <BaseContainer>
        <Row className="py-5">
          <Col md="6">
            <Card className="rounded-0">
              <Card.Body className="py-0 px-0">
                {/*eslint-disable-next-line @next/next/no-img-element*/}
                <img
                  src={
                    productBanner.length > 0
                      ? productBanner[0].image_url
                      : "/images/default-banner.jpg"
                  }
                  alt="About Banner"
                  className="img-fluid"
                />
              </Card.Body>
            </Card>
          </Col>
          <Col md="6">
            <h1 className="ft-24 fw-bold text-uppercase text-center text-danger mb-2">
              Who Are We
            </h1>            
            <div>
              <p className="text-justify ft-14 fw-normal text-color-b94 mt-2 mb-3">
                Who we are? Electron World Ltd is a leading multi-brand retail hub in Abuja and Ikeja,
                Nigeria
              </p>
              <p className="text-justify ft-14 fw-normal text-color-b94 mt-2 mb-3">
                Located in the heart of Gwarinpa, Abuja, Electron World Ltd. 
                serves as a bridge between world class technology and the local market. 
                We pride ourselves on offering a diverse inventory that ranges
                from the latest smart home appliances to heavy-duty work tools and
                high-performance industrial machines.
              </p>
              <h2 className="ft-18 text-dark mt-2 mb-2 text-center ">
                 Our Product Offerings
              </h2>
              <p className="text-justify ft-14 fw-normal text-color-b94 mt-2 mb-3">
                We provide an extensive selection of both brand-new and UK-used (foreign-used) items, ensuring every customer finds a solution that fits their budget:
                  - Home & Office Electronics: Smart TVs (4K/OLED), sound systems, refrigerators, air conditioners, and kitchen appliances.
                  - Computing & Mobile: Laptops, tablets, and essential digital accessories.
                  - Industrial & Work Tools: Specialized machinery, power tools, and industrial washing/drying equipment.
                  - Power Solutions: Solar systems, inverters, and lithium-ion batteries to tackle energy challenges.
                  - General Wares: High-quality furniture, sofas, and household items.
              </p>
              <h2 className="ft-18 text-dark mt-2 mb-2 text-center ">
                 Our Mission
              </h2>
              <p className="text-justify ft-14 fw-normal text-color-b94 mt-2 mb-3">
                Our mission is to empower families and businesses in Abuja and beyond by providing affordable access to the technology and equipment they need to stay productive, entertained, and efficient.
                <ul className="mt-2 mb-2">
                Why Choose Electron World Ltd.?
                  <li>Quality Assurance: Every item, including our foreign-used stock, undergoes rigorous testing to meet high performance standards.</li>
                  <li>Warranty & Support: We stand by our products, offering service and replacement warranties on most electronics to ensure peace of mind.</li>
                  <li>Nationwide Delivery: While based in Abuja, we offer nationwide delivery services to get our products to your doorstep anywhere in Nigeria.</li>
                  <li>Flexible Options: Through our Buy-Sell-Swap program, customers can upgrade their current devices for newer models seamlessly.</li>
                </ul>
              </p>
              <h2 className="ft-18 text-dark mt-2 mb-2 text-center ">
                  Visit Us
              </h2>
              <p className="text-justify ft-14 fw-normal text-color-b94 mt-2 mb-3">
                Experience the best in electronics and general wares at our Abuja showrooms:
                - Headquarters: Suite A06-A07, Gostu Plaza, First Avenue, Gwarinpa, Abuja (Beside Oando Fuel Station).
                - Branch Office: Chiraph Plaza, First Avenue, Gwarimpa, Abuja (Beside Crumbles Supermarket).
                - Ikeja Branch: G12 Ikeja Town Square, Obafemi Awolowo Way, Ikeja, Lagos.
              </p>
            </div>
          </Col>
        </Row>

        <Row className="py-5 border-top">
          <Col md="4" className="text-center">
            <h3 className="ft-30 fw-bold text-dark">2016</h3>
            <p className="ft-16 text-uppercase text-color-b94">Founding Year</p>
          </Col>
          <Col md="4" className="text-center">
            <h3 className="ft-30 fw-bold text-dark">3</h3>
            <p className="ft-16 text-uppercase text-color-b94">Outlets</p>
          </Col>
          <Col md="4" className="text-center">
            <h3 className="ft-30 fw-bold text-dark">100K+</h3>
            <p className="ft-16 text-uppercase text-color-b94">Happy Customers</p>
          </Col>
        </Row>
      </BaseContainer>
    </section>
  );
};

// Provide default banner image for server-side rendering
export const getServerSideProps = async () => {
  const productBanner = [
    { image_url: "/images/default-banner.jpg" }, // make sure this image exists in /public/images
  ];

  return { props: { productBanner } };
};

export default AboutUs;
