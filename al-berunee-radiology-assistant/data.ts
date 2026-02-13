import { ScanType, TemplateData } from './types';

export const TEMPLATES: TemplateData[] = [
  {
    id: ScanType.WHOLE_ABDOMEN,
    title: "Ultrasound of Whole Abdomen",
    sections: [
      {
        id: 'liver',
        label: 'Liver',
        defaultText: 'Liver appears normal in size & shows normal tissue echotexture. Diaphragm and intrahepatic vessel borders are visualized normally.'
      },
      {
        id: 'gb',
        label: 'Gall Bladder',
        defaultText: 'Gall bladder is well outlined, appears normal. Lumen contains no stone or no sign of inflammation. Biliary tree is not dilated.'
      },
      {
        id: 'pancreas',
        label: 'Pancreas',
        defaultText: 'Pancreas appears normal in size & in echotexture.'
      },
      {
        id: 'spleen',
        label: 'Spleen',
        defaultText: 'Spleen is not enlarged in size.'
      },
      {
        id: 'kidneys',
        label: 'Kidneys',
        defaultText: 'Both the kidneys are normal in size and position with well-defined cortex & medulla. No calyceal dilatation is seen on either side.'
      },
      {
        id: 'bladder',
        label: 'Urinary Bladder',
        defaultText: 'Urinary bladder is well filled & appears normal. Wall is not thickened.'
      },
      {
        id: 'pelvis',
        label: 'Pelvic Cavity',
        defaultText: 'Pelvic cavity reveals no abnormality. Uterus and adnexa appear normal (if visible).'
      },
      {
        id: 'gut',
        label: 'Gut / Others',
        defaultText: 'No free gas under domes of diaphragm. No abnormal multiple gas-fluid level is seen in abdomen. Gut loops are not distended.'
      }
    ],
    findings: [
      {
        keywords: ['fatty liver', 'fatty liver grade 1'],
        sectionId: 'liver',
        text: 'Liver appears normal in size & minimal diffuse increase in hepatic echogenicity with normal visualization of diaphragm and intrahepatic vessel borders.',
        comment: 'Grade-I fatty change in liver.'
      },
      {
        keywords: ['fatty liver grade 2'],
        sectionId: 'liver',
        text: 'Liver appears normal in size & moderate diffuse increase in hepatic echogenicity with slightly impaired visualization of diaphragm and intrahepatic vessel borders.',
        comment: 'Grade-II fatty change in liver.'
      },
      {
        keywords: ['fatty liver grade 3'],
        sectionId: 'liver',
        text: 'Liver appears normal in size & marked increased in echogenicity with poor penetration of posterior segment of right lobe of liver and poor or no visualization of hepatic vessels and diaphragm.',
        comment: 'Grade-III fatty change in liver.'
      },
      {
        keywords: ['gb stone', 'cholelithiasis', 'gall stone'],
        sectionId: 'gb',
        text: 'Gall bladder is normal in size. Lumen contains multiple variable sized stones (& smaller) inside.',
        comment: 'Cholelithiasis.'
      },
      {
        keywords: ['single gb stone'],
        sectionId: 'gb',
        text: 'Gall bladder is normal in size. Lumen contains single stone (mm) inside.',
        comment: 'Cholelithiasis (Single Stone).'
      },
      {
        keywords: ['appendicitis'],
        sectionId: 'gut',
        text: 'A peristaltic blind ended tubular structure with inflamed walls is seen in the RIF. Minimal collection is seen in RIF. Please correlate clinically.',
        comment: 'Suggestive of appendicitis.'
      },
      {
        keywords: ['perforation'],
        sectionId: 'gut',
        text: 'Excessive gas is seen in the abdomen. Moderate collection is seen in the Morrison’s pouch and in the pelvic cavity. Gut loops are distended.',
        comment: 'Suggestive of perforation of hollow viscous.'
      }
    ]
  },
  {
    id: ScanType.PREGNANCY_EARLY,
    title: "Ultrasound of Pregnancy Profile (Early)",
    sections: [
      {
        id: 'bladder',
        label: 'Urinary Bladder',
        defaultText: 'Urinary bladder is well filled & appears normal.'
      },
      {
        id: 'uterus',
        label: 'Uterus',
        defaultText: 'Uterus is gravid containing a gestational sac.'
      },
      {
        id: 'adnexa',
        label: 'Adnexa',
        defaultText: 'Adnexa appears normal.'
      }
    ],
    findings: [
      {
        keywords: ['5 weeks'],
        sectionId: 'uterus',
        text: 'Uterus is gravid containing a gestational sac without fetal pole. MSD- 15.7 mm corresponds to 05± 1 weeks of pregnancy.',
        comment: '05± 1 weeks of pregnancy. Adv: Follow up scan after two weeks.'
      },
      {
        keywords: ['6 weeks'],
        sectionId: 'uterus',
        text: 'Uterus is gravid containing a gestational sac without fetal pole. MSD-25.2 mm corresponds to 06 ± 1 weeks of pregnancy. Sac margin is regular. No perisac collection is seen.',
        comment: '06± 1 weeks of pregnancy. Adv: Follow up.'
      },
      {
        keywords: ['7 weeks'],
        sectionId: 'uterus',
        text: 'Uterus is gravid containing a gestational sac having an embryo with cardiac activity. CRL- 13 mm corresponds to 07 ± 1 weeks of pregnancy.',
        comment: '07 ± 1 weeks of pregnancy.'
      },
      {
        keywords: ['8 weeks'],
        sectionId: 'uterus',
        text: 'Uterus is gravid containing a gestational sac having an embryo with cardiac activity. CRL- 13 mm corresponds to 08 ± 1 weeks of pregnancy.',
        comment: '08 ± 1 weeks of pregnancy.'
      },
      {
        keywords: ['blighted ovum'],
        sectionId: 'uterus',
        text: 'Uterus is gravid containing a large gestational sac without any fetal pole. MSD- 34.6 mm corresponds to about 08 weeks gestation.',
        comment: 'Suspected blighted ovum.'
      },
      {
        keywords: ['molar pregnancy'],
        sectionId: 'uterus',
        text: 'Uterus is hugely enlarged in size and filled with heterogeneous structures interspersed with cystic spaces. No embryo /fetus is seen.',
        comment: 'Suggestive of molar pregnancy. Adv. β-HCG Level.'
      },
      {
        keywords: ['incomplete abortion'],
        sectionId: 'uterus',
        text: 'Uterus appears enlarged in size & anteverted in position. There is a large distorted gestational sac in lower uterine segment and considerable amount of echogenic structures are also noted in cavity.',
        comment: 'Suggestive of incomplete abortion.'
      }
    ]
  },
  {
    id: ScanType.PREGNANCY_LATE,
    title: "Ultrasound of Pregnancy Profile (2nd/3rd Trimester)",
    sections: [
      {
        id: 'overview',
        label: 'Overview',
        defaultText: 'Uterus is gravid containing a single live fetus inside.'
      },
      {
        id: 'biometry',
        label: 'Biometry',
        defaultText: 'BPD: [BPD] mm.\nFL: [FL] mm.\nAC: [AC] mm.'
      },
      {
        id: 'amniotic',
        label: 'Amniotic Fluid',
        defaultText: 'Amniotic fluid: Adequate.'
      },
      {
        id: 'placenta',
        label: 'Placenta',
        defaultText: 'Placenta: Posterior (Developing), Grade I.'
      },
      {
        id: 'cardiac',
        label: 'Cardiac',
        defaultText: 'Fetal cardiac pulsation: Present and regular.'
      },
      {
        id: 'movement',
        label: 'Movement',
        defaultText: 'Fetal movement: Seen.'
      },
      {
        id: 'anatomy',
        label: 'Fetal Anatomy',
        defaultText: 'Head, Spine, Stomach bubble, Kidneys, Bladder, and Limbs visualized and appear normal.'
      }
    ],
    findings: [
      {
        keywords: ['breech'],
        sectionId: 'overview',
        text: 'Uterus is gravid containing a single live fetus inside. Presentation: Breech.',
        comment: 'Single live pregnancy with breech presentation.'
      },
      {
        keywords: ['cephalic'],
        sectionId: 'overview',
        text: 'Uterus is gravid containing a single live fetus inside. Presentation: Cephalic.',
        comment: 'Single live pregnancy with cephalic presentation.'
      }
    ]
  },
  {
    id: ScanType.KUB,
    title: "Ultrasound of K.U.B Region",
    sections: [
      {
        id: 'kidneys',
        label: 'Kidneys',
        defaultText: 'Both kidneys are normal in size, position, and echotexture. Corticomedullary differentiation is maintained.'
      },
      {
        id: 'ureters',
        label: 'Ureters',
        defaultText: 'Ureters are not dilated.'
      },
      {
        id: 'bladder',
        label: 'Urinary Bladder',
        defaultText: 'Urinary bladder is well filled and wall thickness is normal. No calculus or mass lesion seen.'
      },
      {
        id: 'prostate',
        label: 'Prostate (Male) / Adnexa (Female)',
        defaultText: 'Prostate is normal in size and echotexture (if male). / Adnexa appears normal (if female).'
      }
    ],
    findings: [
      {
        keywords: ['renal stone', 'kidney stone'],
        sectionId: 'kidneys',
        text: 'Right kidney shows a hyperechoic structure with posterior acoustic shadowing suggestive of calculus. Left kidney is normal.',
        comment: 'Right renal calculus.'
      },
      {
        keywords: ['hydronephrosis'],
        sectionId: 'kidneys',
        text: 'Mild calyceal dilatation is seen with dilatation of the renal pelvis. Cortical thickness is preserved.',
        comment: 'Mild hydronephrosis.'
      },
      {
        keywords: ['prostatomegaly', 'enlarged prostate'],
        sectionId: 'prostate',
        text: 'Prostate appears enlarged in size & normal in echotexture. Prostatic weight approx [WEIGHT] gm.',
        comment: 'Prostatomegaly.'
      }
    ]
  },
  {
    id: ScanType.BREAST,
    title: "Ultrasound of Breast",
    sections: [
      {
        id: 'parenchyma',
        label: 'Parenchyma',
        defaultText: 'Bilateral breast parenchyma appears normal with normal glandular and fatty components. No focal mass lesion seen.'
      },
      {
        id: 'ducts',
        label: 'Ducts',
        defaultText: 'No ductal dilatation seen.'
      },
      {
        id: 'skin',
        label: 'Skin/Nipple',
        defaultText: 'Skin and nipple-areolar complex appear normal.'
      },
      {
        id: 'axilla',
        label: 'Axilla',
        defaultText: 'No significant axillary lymphadenopathy seen.'
      }
    ],
    findings: [
      {
        keywords: ['fibroadenoma'],
        sectionId: 'parenchyma',
        text: 'There is a well-defined hypoechoic lesion seen in the upper outer quadrant of right breast, rest of the breast parenchyma appears normal. No calcification is seen.',
        comment: 'Suggestive of fibroadenoma in right breast.'
      },
      {
        keywords: ['mastitis'],
        sectionId: 'parenchyma',
        text: 'Right breast shows heterogeneous parenchyma with predominant glandular component there is irregular anechoic area seen just beneath the areola.',
        comment: 'Suggestive of mastitis.'
      },
      {
        keywords: ['abscess'],
        sectionId: 'parenchyma',
        text: 'There is hypoechoic area noted in central part of left breast, rest of the breast parenchyma appears normal. Skin is edematous.',
        comment: 'Suggestive of abscess in left breast.'
      }
    ]
  },
  {
    id: ScanType.THYROID,
    title: "Ultrasound of Thyroid Gland",
    sections: [
      {
        id: 'lobes',
        label: 'Lobes',
        defaultText: 'Both lobes of thyroid gland appear normal in size and shape. Tissue echotexture is homogeneous.'
      },
      {
        id: 'lesions',
        label: 'Lesions',
        defaultText: 'No mass or cyst is seen.'
      },
      {
        id: 'isthmus',
        label: 'Isthmus',
        defaultText: 'Isthmus appears normal.'
      },
      {
        id: 'surrounding',
        label: 'Surrounding Structures',
        defaultText: 'Surrounding vessels and neck muscles appear normal.'
      }
    ],
    findings: [
      {
        keywords: ['nodular goiter', 'thyroid nodule'],
        sectionId: 'lobes',
        text: 'Right lobe of thyroid gland appears normal in size. There is iso to hyper echoic well defined lesion in right lobe of thyroid. No calcifications are seen.',
        comment: 'Suggestive of nodular lesion in thyroid (Nodular Goiter).'
      }
    ]
  }
];
