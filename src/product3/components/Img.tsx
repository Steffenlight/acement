import React from 'react'
import type { JSX } from 'react/jsx-runtime'

import StudyChartTile from './StudyChartTile.tsx'
import StudyStatsTile from './StudyStatsTile.tsx'
import ReviewQuoteTile from './ReviewQuoteTile.tsx'
import FounderQuoteTile from './FounderQuoteTile.tsx'


import images_2676f42d_fd23_4670_860e_14ebb197c553_png from '/images/2676f42d-fd23-4670-860e-14ebb197c553.webp';
import images_363d229a_d0ab_47d2_9427_5734edda6e91_png from '/images/363d229a-d0ab-47d2-9427-5734edda6e91.webp';
import images_2961d96d_229d_4d18_8399_ee1eee06b352_png from '/images/2961d96d-229d-4d18-8399-ee1eee06b352.webp';
import images_b2c4a734_08eb_4b49_b60f_db217c84eb55_png from '/images/b2c4a734-08eb-4b49-b60f-db217c84eb55.webp';
import images_366dfaf0_6ab6_46b7_b508_11c531f02aee_jpg from '/images/366dfaf0-6ab6-46b7-b508-11c531f02aee.webp';
import images_b6d89312_abd3_4884_8780_c7cd893de43f_png from '/images/b6d89312-abd3-4884-8780-c7cd893de43f.webp';
import images_50b89d53_7acb_4ece_85cf_0a7701f97477_png from '/images/50b89d53-7acb-4ece-85cf-0a7701f97477.webp';
import images_d35adac3_d664_48c3_be73_be9ec480149b_png from '/images/d35adac3-d664-48c3-be73-be9ec480149b.webp';
import images_ca50f806_35dd_4d1d_b031_0e660b971097_png from '/images/ca50f806-35dd-4d1d-b031-0e660b971097.webp';
import images_497bb42f_f0f7_490a_851a_f91aaee60156_png from '/images/497bb42f-f0f7-490a-851a-f91aaee60156.webp';
import images_40ef48fe_dac5_4298_a5ea_8db5db4ec597_jpg from '/images/40ef48fe-dac5-4298-a5ea-8db5db4ec597.webp';
import images_332f7015_b967_42d3_a4e4_3da99e2c2722_png from '/images/332f7015-b967-42d3-a4e4-3da99e2c2722.webp';
// Slot 11 on phones uses light-hero-v3-1000.webp, a 1000px copy of
// light-hero-v3.webp (speed pass 2026-12-03): sharp at the slot's ~350px on
// 3x screens, 76 KB down to 16 KB. index.html preloads the same file.
// light-hand-v2-1000.webp: 1000px copy for the gallery (max ~525px shown), 143 KB down (2026-12-03).
import images_light_hand from '/images/light-hand-v2-1000.webp';
import images_light_tablet from '/images/light-tablet-wide.webp';
import images_cells_dish from '/images/study-cells.webp';
import images_b37770da_6538_4b5f_ae22_df6d56b2f30a_png from '/images/b37770da-6538-4b5f-ae22-df6d56b2f30a.webp';
import images_e5c557bf_1da5_4206_9c5a_103868f1b42a_png from '/images/e5c557bf-1da5-4206-9c5a-103868f1b42a.webp';
import images_2e8465cf_9b83_471b_90d8_3bc7d95f6804_png from '/images/2e8465cf-9b83-471b-90d8-3bc7d95f6804.webp';
import images_51910dd3_c2cb_482f_81ae_3153a1ddbd7d_png from '/images/51910dd3-c2cb-482f-81ae-3153a1ddbd7d.webp';
import images_dceccf4d_4a64_466b_873d_86b08217456e_png from '/images/dceccf4d-4a64-466b-873d-86b08217456e.webp';
import images_93f91d3c_8b0c_4358_b274_23c000f16d83_png from '/images/93f91d3c-8b0c-4358-b274-23c000f16d83.webp';
import images_1ac4139b_63d2_4cde_af07_7e80da090fff_png from '/images/1ac4139b-63d2-4cde-af07-7e80da090fff.webp';
import images_193f6ee7_60c4_4a8e_b97c_c1d9e037d923_png from '/images/193f6ee7-60c4-4a8e-b97c-c1d9e037d923.webp';
import images_ddcd5907_96f2_4178_b5d3_aa3d3df3ac28_png from '/images/ddcd5907-96f2-4178-b5d3-aa3d3df3ac28.webp';
import images_1fe980fe_695a_4fbc_a2da_3c39f49ef99c_svg from '/images/1fe980fe-695a-4fbc-a2da-3c39f49ef99c.svg';
import images_756fa111_e2d5_4b92_b320_af9ef4c76841_jpg from '/images/756fa111-e2d5-4b92-b320-af9ef4c76841.webp';
// Warm-to-cool recolour of 25fb3031-…, and downscaled from 3840 to 1080,
// which is the size the timeline thumbnail actually renders at.
import images_mito_single_cool from '/images/mito-single-cool.webp';
import images_a4041f6b_ae3f_40d0_b546_87deab2fe1bc_jpg from '/images/a4041f6b-ae3f-40d0-b546-87deab2fe1bc.webp';
import images_5ab56cbc_eff4_426f_bf8e_8b3840d43a80_svg from '/images/5ab56cbc-eff4-426f-bf8e-8b3840d43a80.svg';
import images_90aeff79_c096_458b_ac29_edf3a6036ff3_svg from '/images/90aeff79-c096-458b-ac29-edf3a6036ff3.svg';
import images_59113a10_a0b0_475f_b457_ef47c4a0888e_svg from '/images/59113a10-a0b0-475f-b457-ef47c4a0888e.svg';
import images_850ea5fb_5d0d_45d5_ae0c_2912ade5d89f_svg from '/images/850ea5fb-5d0d-45d5-ae0c-2912ade5d89f.svg';
import images_c87ddef7_a885_4fbd_aef3_bcfcd0e51559_svg from '/images/c87ddef7-a885-4fbd-aef3-bcfcd0e51559.svg';
import images_cc2ebe2f_3eb0_424c_8578_bdedb1faca62_svg from '/images/cc2ebe2f-3eb0-424c-8578-bdedb1faca62.svg';
import images_6887c908_7f57_40cd_9ab8_ece6b2ff6659_svg from '/images/6887c908-7f57-40cd-9ab8-ece6b2ff6659.svg';
import images_c412221f_cc64_4136_9336_c245078089ca_svg from '/images/c412221f-cc64-4136-9336-c245078089ca.svg';
import images_35662e78_4545_47b5_9b57_41ad91798086_png from '/images/35662e78-4545-47b5-9b57-41ad91798086.webp';
import images_8f11680c_8a8c_42c8_81f7_3849ae6a44cf_png from '/images/8f11680c-8a8c-42c8-81f7-3849ae6a44cf.webp';
// Warm-to-cool recolour of milestone-day30.webp.
import images_milestone_day30 from '/images/milestone-day30-cool.webp';
import images_milestone_day60 from '/images/milestone-day60.webp';
import images_milestone_day120 from '/images/milestone-day120.webp';

export const Img = ({ id }) => {
    switch (String(id)) {    case "0":
        return (
            <img alt={"Mitopure Gummies"} loading={"lazy"} width={"1600"} height={"2000"} decoding={"async"} style={{color:"transparent", maxWidth:"100%", height:"auto"}} sizes={""} src={images_2676f42d_fd23_4670_860e_14ebb197c553_png}></img>
        );
    case "1":
        return (
            <img alt={"Mitopure Gummies"} loading={"lazy"} width={"1600"} height={"2000"} decoding={"async"} style={{color:"transparent", maxWidth:"100%", height:"auto"}} sizes={""} src={images_363d229a_d0ab_47d2_9427_5734edda6e91_png}></img>
        );
    case "2":
        return (
            <img alt={"Mitopure Softgels"} loading={"lazy"} width={"1600"} height={"2000"} decoding={"async"} style={{color:"transparent", maxWidth:"100%", height:"auto"}} sizes={""} src={images_2961d96d_229d_4d18_8399_ee1eee06b352_png}></img>
        );
    case "3":
        return (
            <img alt={"Mitopure Softgels"} loading={"lazy"} width={"1600"} height={"2000"} decoding={"async"} style={{color:"transparent", maxWidth:"100%", height:"auto"}} sizes={""} src={images_b2c4a734_08eb_4b49_b60f_db217c84eb55_png}></img>
        );
    case "4":
        return (
            <img alt={""} role={"presentation"} loading={"lazy"} decoding={"async"} sizes={""} src={images_366dfaf0_6ab6_46b7_b508_11c531f02aee_jpg} style={{position:"absolute", height:"100%", width:"100%", inset:"0px", objectFit:"cover", color:"transparent"}}></img>
        );
    case "5":
        return (
            <img alt={"Science of Mitopure (Urolithin A)"} loading={"lazy"} width={"1200"} height={"1200"} decoding={"async"} style={{color:"transparent"}} sizes={""} src={images_b6d89312_abd3_4884_8780_c7cd893de43f_png}></img>
        );
    case "6":
        return (
            <img alt={"How Mitopure (Urolithin A) works"} loading={"lazy"} width={"1200"} height={"1200"} decoding={"async"} style={{color:"transparent"}} sizes={""} src={images_50b89d53_7acb_4ece_85cf_0a7701f97477_png}></img>
        );
    case "7":
        return (
            <img alt={"Mitopure (Urolithin A) Benefits"} loading={"lazy"} width={"1200"} height={"1200"} decoding={"async"} style={{color:"transparent"}} sizes={""} src={images_d35adac3_d664_48c3_be73_be9ec480149b_png}></img>
        );
    case "8":
        return (
            <img alt={"US flag"} loading={"lazy"} width={"2640"} height={"1760"} decoding={"async"} className={"round"} style={{color:"transparent"}} sizes={""} src={images_ca50f806_35dd_4d1d_b031_0e660b971097_png}></img>
        );
    case "9":
        return (
            <img alt={"person running"} loading={"lazy"} width={"2640"} height={"1760"} decoding={"async"} className={"round"} style={{color:"transparent"}} sizes={""} src={images_497bb42f_f0f7_490a_851a_f91aaee60156_png}></img>
        );
    case "10":
        return (
            <img alt={"Urolithin A vs Creatine"} loading={"lazy"} width={"2640"} height={"1760"} decoding={"async"} className={"round"} style={{color:"transparent"}} sizes={""} src={images_40ef48fe_dac5_4298_a5ea_8db5db4ec597_jpg}></img>
        );
    // Slot 11 is the first frame of the product gallery — the image the page
    // opens on. Swapped from the captured softgels shot to ACE's own.
    case "11":
        return (
            /* Desktop gets light-hero-wide.webp (2026-11-24): the same shot
             * outpainted to 3:2 so the bottle is not cropped in the wide
             * slot. The original bottle pixels are pasted back over the AI
             * bottle; source files in ~/light-brand/imagery/hero-wide-2026-11-24/. */
            <picture style={{display:"contents"}}>
                <source media={"(min-width: 960px)"} srcSet={"/images/light-hero-wide.webp"} />
                <img alt={"LIGHT SC-01 metabolic health supplement"} width={"1528"} height={"2000"} decoding={"async"} fetchPriority={"high"} style={{color:"transparent", width:"100%", height:"100%", objectFit:"cover"}} sizes={""} src={"/images/light-hero-v3-1000.webp"}></img>
            </picture>
        );
    // The gallery's third frame (2026-11-02): one tablet on a white dish.
    // light-tablet-wide.webp (2026-11-03) is light-tablet.webp scaled to 87%
    // and set lower on its own blurred, regrained border, same 1509x2000.
    // The cells frame (2026-11-02): microscopy still, from
    // The grainy study still (study-cells.webp), which the stats frame used
    // until that frame was dropped on 2026-11-03. 1432x1790 is 4:5.
    case "cells-dish":
        return (
            <img alt={"Cells under a microscope"} loading={"lazy"} width={"1432"} height={"1790"} decoding={"async"} style={{color:"transparent", width:"100%", height:"100%", objectFit:"cover"}} sizes={""} src={images_cells_dish}></img>
        );
    case "light-tablet":
        return (
            <img alt={"A single LIGHT SC-01 tablet"} loading={"eager"} fetchPriority={"low"} width={"1509"} height={"2000"} decoding={"async"} style={{color:"transparent", width:"100%", height:"100%", objectFit:"cover"}} sizes={""} src={images_light_tablet}></img>
        );
    // The gallery's second frame. Loads straight away at low priority: it
    // peeks in beside the hero on phones (lazy left it blank, 2026-12-03).
    // 1611x2000 is exactly the slot's 4:5, so
    // cover crops nothing.
    case "light-hand":
        return (
            <img alt={"LIGHT SC-01 held at the waist"} loading={"eager"} fetchPriority={"low"} width={"1587"} height={"2000"} decoding={"async"} style={{color:"transparent", width:"100%", height:"100%", objectFit:"cover"}} sizes={""} src={images_light_hand}></img>
        );
    // The gallery's fifth frame (was fourth until the cells video took that
    // slot). 775x1080 is taller than the slot's 4:5, so cover takes about 5%
    // off the top and bottom — above the hair and below the shoulders.
    // Now the founder's quote over that portrait, drawn live in
    // components/FounderQuoteTile.tsx (which imports the same image).
    case "12":
        return <FounderQuoteTile />;
    // Was the capture's +12% strength graph. Rebuilt as our own descending
    // body-weight chart in components/StudyChartTile.tsx, drawn live rather
    // than exported flat.
    case "13":
        return <StudyChartTile />;
    // Was the capture's "Urolithin A key facts" card, which was Timeline's
    // ingredient on Timeline's layout. Now our three study figures over the
    // cell image.
    case "14":
        return <StudyStatsTile />;
    // Was the capture's flat Mitopure review image. Now our own quote over
    // the braids portrait, drawn live in components/ReviewQuoteTile.tsx.
    case "15":
        return <ReviewQuoteTile />;
    case "16":
        return (
            <img alt={"Urolithin A Mitopure Softgels ingredients"} loading={"lazy"} width={"1600"} height={"2000"} decoding={"async"} style={{color:"transparent", maxWidth:"100%", height:"auto"}} sizes={""} src={images_51910dd3_c2cb_482f_81ae_3153a1ddbd7d_png}></img>
        );
    case "17":
        return (
            <img alt={"Urolithin A Mitopure Softgels sample"} loading={"lazy"} width={"1600"} height={"2000"} decoding={"async"} src={images_dceccf4d_4a64_466b_873d_86b08217456e_png} style={{color:"transparent", maxWidth:"100%", height:"auto"}} sizes={""}></img>
        );
    case "18":
        return (
            <img alt={""} loading={"lazy"} width={"200"} height={"200"} decoding={"async"} sizes={""} src={images_93f91d3c_8b0c_4358_b274_23c000f16d83_png} style={{color:"transparent"}}></img>
        );
    case "19":
        return (
            <img alt={""} loading={"lazy"} width={"200"} height={"200"} decoding={"async"} sizes={""} src={images_1ac4139b_63d2_4cde_af07_7e80da090fff_png} style={{color:"transparent"}}></img>
        );
    case "20":
        return (
            <img alt={""} loading={"lazy"} width={"200"} height={"200"} decoding={"async"} sizes={""} src={images_193f6ee7_60c4_4a8e_b97c_c1d9e037d923_png} style={{color:"transparent"}}></img>
        );
    case "21":
        return (
            <img alt={""} loading={"lazy"} width={"200"} height={"200"} decoding={"async"} sizes={""} src={images_ddcd5907_96f2_4178_b5d3_aa3d3df3ac28_png} style={{color:"transparent"}}></img>
        );
    case "22":
        return (
            <img alt={"Cell Reports Medicine"} loading={"lazy"} className={"css-1fs0fwq"} src={images_1fe980fe_695a_4fbc_a2da_3c39f49ef99c_svg}></img>
        );
    case "23":
        return (
            <img alt={"Cells"} loading={"lazy"} width={"1080"} height={"1080"} decoding={"async"} sizes={""} src={images_756fa111_e2d5_4b92_b320_af9ef4c76841_jpg} style={{color:"transparent", backgroundSize:"cover", backgroundPosition:"50% 50%", backgroundRepeat:"no-repeat"}}></img>
        );
    case "24":
        return (
            <img alt={"Mitophagy"} loading={"lazy"} width={"1080"} height={"1080"} decoding={"async"} sizes={""} src={images_mito_single_cool} style={{color:"transparent", backgroundSize:"cover", backgroundPosition:"50% 50%", backgroundRepeat:"no-repeat"}}></img>
        );
    case "25":
        return (
            <img alt={"Mitochondrial biogenesis"} loading={"lazy"} width={"1080"} height={"1080"} decoding={"async"} sizes={""} src={images_milestone_day30} style={{color:"transparent", backgroundSize:"cover", backgroundPosition:"50% 50%", backgroundRepeat:"no-repeat"}}></img>
        );
    case "26":
        return (
            <img alt={"Woman boxing"} loading={"lazy"} width={"1080"} height={"1080"} decoding={"async"} sizes={""} src={images_milestone_day60} style={{color:"transparent", backgroundSize:"cover", backgroundPosition:"50% 50%", backgroundRepeat:"no-repeat"}}></img>
        );
    case "27":
        return (
            <img alt={"Muscle fibers"} loading={"lazy"} width={"1080"} height={"1080"} decoding={"async"} sizes={""} src={images_milestone_day120} style={{color:"transparent", backgroundSize:"cover", backgroundPosition:"50% 50%", backgroundRepeat:"no-repeat"}}></img>
        );
    case "28":
        return (
            <img alt={"Healthy cell"} loading={"lazy"} width={"1200"} height={"1200"} decoding={"async"} sizes={""} src={images_a4041f6b_ae3f_40d0_b546_87deab2fe1bc_jpg} style={{color:"transparent", backgroundSize:"cover", backgroundPosition:"50% 50%", backgroundRepeat:"no-repeat"}}></img>
        );
    case "29":
        return (
            <img alt={"Clean Label Certified"} className={"chakra-image css-1wgyv28"} src={images_5ab56cbc_eff4_426f_bf8e_8b3840d43a80_svg}></img>
        );
    case "30":
        return (
            <img alt={"NSF Certified for Sport®"} className={"chakra-image css-1wgyv28"} src={images_90aeff79_c096_458b_ac29_edf3a6036ff3_svg}></img>
        );
    case "31":
        return (
            <img alt={"FDA GRAS Favorable Review"} className={"chakra-image css-1wgyv28"} src={images_59113a10_a0b0_475f_b457_ef47c4a0888e_svg}></img>
        );
    case "32":
        return (
            <img width={"88"} height={"61"} alt={"Elon Musk’s Mom, Maye Musk, Reveals The Secrets To Healthy Aging"} loading={"lazy"} className={"chakra-image css-yvqbvs"} src={images_850ea5fb_5d0d_45d5_ae0c_2912ade5d89f_svg}></img>
        );
    case "33":
        return (
            <img width={"199"} height={"61"} alt={"Swiss biotech group looks to tap anti-ageing effect of pomegranates"} loading={"lazy"} className={"chakra-image css-yvqbvs"} src={images_c87ddef7_a885_4fbd_aef3_bcfcd0e51559_svg}></img>
        );
    case "34":
        return (
            <img width={"79"} height={"61"} alt={"A recent clinical study shows that a natural molecule, Urolithin A, can significantly improve muscle endurance in older people. "} loading={"lazy"} className={"chakra-image css-yvqbvs"} src={images_cc2ebe2f_3eb0_424c_8578_bdedb1faca62_svg}></img>
        );
    case "35":
        return (
            <img width={"155"} height={"61"} alt={"It’s all about having the most current, cutting-edge nutrition, coaching, and performance data"} loading={"lazy"} className={"chakra-image css-yvqbvs"} src={images_6887c908_7f57_40cd_9ab8_ece6b2ff6659_svg}></img>
        );
    case "36":
        return (
            <img width={"203"} height={"61"} alt={"These preliminary results suggest that urolithin A supplementation may help counteract age-related declines in muscle performance."} loading={"lazy"} className={"chakra-image css-yvqbvs"} src={images_c412221f_cc64_4136_9336_c245078089ca_svg}></img>
        );
    case "37":
        return (
            <img alt={"Mitopure Powder"} loading={"lazy"} width={"1600"} height={"2000"} decoding={"async"} style={{color:"transparent", maxWidth:"100%", height:"auto"}} sizes={""} src={images_35662e78_4545_47b5_9b57_41ad91798086_png}></img>
        );
    case "38":
        return (
            <img alt={"Mitopure Powder"} loading={"lazy"} width={"1600"} height={"2000"} decoding={"async"} style={{color:"transparent", maxWidth:"100%", height:"auto"}} sizes={""} src={images_8f11680c_8a8c_42c8_81f7_3849ae6a44cf_png}></img>
        );
    default:
        return null;
    }
};

export default Img
