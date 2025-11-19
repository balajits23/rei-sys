import Image from "next/image";
import styles from "./page.module.css";
import { Box, Typography } from "@mui/material";
import ImageList from '@mui/material/ImageList';
import ImageListItem from '@mui/material/ImageListItem';
import Divider from '@mui/material/Divider';
import { benefit_const, CEO_IMAGE, DIRECTOR_IMAGE, imageData, OurCustomersImage } from "./page.contants";

export default function Home() {

  const BenefitItem = ({ name, img, desc }) => {
    return (
      <Box className={styles.benefitItem}>
        <Box>
          <Typography variant="p" component="p">
            {name}
          </Typography>
          <Image src={img} width={50} height={50} alt="logo" />
        </Box>
        <Typography variant="p" component="p">
          {desc}
        </Typography>
      </Box>
    );
  };

  return (
    <Box className={styles.mainSection}>
      <Box className={styles.section1}>
        <Box className={styles.section1_sub1}>
          <Typography variant="h2" component="h2">
            REVOLUTIONIZING
          </Typography>
          <Typography variant="h2" component="h2">
            HYGIENE IN DiSPENSARIES
          </Typography>
          <Typography variant="h5" component="h5">
            Elevate Your Beverage Quality with Rei-Sys
          </Typography>
        </Box>
      </Box>
      <Box className={styles.section2}>
        <Typography variant="h5" component="p" align="center">
          Rei-Sys was founded to address the critical need for clean dispensing lines in the beer industry. Unclean pipelines compromised beer quality and posed health risks, inspiring the creation of an innovative cleaning device and solution. Today, Rei-Sys continues to uphold the highest standards of hygiene, expanding its reach global.
        </Typography>
      </Box>
      <Box className={styles.section3}>
        <Typography variant="h5" component="p" align="center">
          At Rei-Sys, our mission and vision are to revolutionize the beverage industry with innovative, efficient, and Eco-friendly cleaning solutions for Dispensing Systems. We aim to set the global standard for beverage hygiene and quality, ensuring every pour is perfect and every customer is satisfied.
        </Typography>
      </Box>
      <Box className={styles.section4}>
        <Box>
          <Typography variant="h3" component="h3" align="center">
            Why Choose Rei-Sys?
          </Typography>
        </Box>
        <Box className={styles.benefitCont}>
          <Box className={styles.benefitCont_Col1}>
            {benefit_const.slice(0, 2).map((item, index) => (
              <BenefitItem key={index} {...item} />
            ))}
          </Box>
          <Box className={styles.benefitCont_Col2}>
            {benefit_const.slice(2, 4).map((item, index) => (
              <BenefitItem key={index} {...item} />
            ))}
          </Box>
        </Box>
        <Box className={styles.sustainableSection}>
          <Box className={styles.sustainableContentSection}>
            <Typography variant="h3" component="h3">
              Sustainable Development Goals
            </Typography>
            <Typography variant="p" component="p">
              Rei-Sys is committed to environmental sustainability. Our cleaning systems are designed to operate without electricity, significantly reducing the carbon footprint. By cutting water usage in half and minimizing reliance on harsh chemicals, we contribute to a greener and more sustainable industry. Additionally, the elimination of third-party logistics for cleaning further reduces carbon emissions, aligning with global sustainability goals.
            </Typography>
            <ImageList sx={{ width: '100%' }} cols={6}>
              {imageData.map((item) => (
                <ImageListItem key={item.img}>
                  <Image src={item.img} width={120} height={120} alt={item.title} />
                </ImageListItem>
              ))}
            </ImageList>
          </Box>
        </Box>
      </Box>
      <Box className={styles.section5}>
        <Typography variant="h3" component="h3">
          Our Customers
        </Typography>
        <Image src={OurCustomersImage} layout="responsive" style={{ width: '100%', height: 'auto' }} alt={'OurCustomers'} />
      </Box>
      <Box className={styles.section6}>
        <Box className={styles.footerSection1}>
          <Typography variant="h5" component="h5">
            Meet The Team
          </Typography>
          <Box className={styles.teamImages}>
            <Box className={styles.imageItem}>
              <Image src={CEO_IMAGE} width={250} height={250} style={{ borderRadius: '50%', border: '1px solid #000' }} />
              <Box className={styles.teamMemberName}>
                <Typography variant="p" component="p">
                  Karan Borse
                </Typography>
                <Typography variant="p" component="p">
                  Managing Director | CEO
                </Typography>
              </Box>
            </Box>
            <Box className={styles.imageItem}>
              <Image src={DIRECTOR_IMAGE} width={250} height={250} style={{ borderRadius: '50%', border: '1px solid #000' }} />
              <Box className={styles.teamMemberName}>
                <Typography variant="p" component="p">
                  Thorsten Scheel
                </Typography>
                <Typography variant="p" component="p">
                  Director
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>
        <Divider />
      </Box>
    </Box>
  );
}
