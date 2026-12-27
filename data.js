/* =========================================================
   MedHub AI — Curated MBBS Dataset & Offline AI Tutor Base
   Coordinates verified visually against coordinate grids.
   ========================================================= */

window.MEDHUB_DATA = {
  anatomyPlates: [
    {
      id: 'heart',
      shortTitle: 'Heart Cutaway',
      system: 'Cardiovascular System · Thorax',
      title: 'Human Heart — Anterior Coronal Cutaway',
      type: 'image',
      image: 'assets/heart.jpg',
      alt: 'Anterior coronal cutaway diagram of the human heart showing chambers, valves, and great vessels',
      structures: [
        {
          id: 'svc', num: 1, x: 32, y: 29,
          name: 'Superior Vena Cava (SVC)',
          latin: 'Vena cava superior',
          relations: 'Formed by union of right and left brachiocephalic veins behind right 1st costal cartilage; enters upper posterior right atrium.',
          blood: 'Drains venous blood from head, neck, upper limbs, and thorax (via azygos vein).',
          nerve: 'Pericardial reflection supplied by phrenic nerve (C3–C5); sinus node lies near its junction.',
          clinical: 'SVC obstruction (e.g., bronchogenic carcinoma, lymphoma) causes facial plethora, distended non-pulsatile neck veins, and Pemberton sign.'
        },
        {
          id: 'aortic-arch', num: 2, x: 45, y: 22,
          name: 'Aortic Arch & Great Branches',
          latin: 'Arcus aortae',
          relations: 'Begins & ends at sternal angle (T4/T5). Gives off brachiocephalic trunk, left common carotid, and left subclavian arteries.',
          blood: 'Carries oxygenated blood from the left ventricle to systemic circulation.',
          nerve: 'Baroreceptors innervated by vagus nerve (CN X) for blood pressure reflex; left recurrent laryngeal nerve loops beneath it.',
          clinical: 'Aortic arch aneurysm compresses the left recurrent laryngeal nerve → hoarseness (Ortner syndrome) or trachea → stridor. Check ligamentum arteriosum in coarctation.'
        },
        {
          id: 'pulm-trunk', num: 3, x: 54, y: 34,
          name: 'Pulmonary Trunk',
          latin: 'Truncus pulmonalis',
          relations: 'Arises from conus arteriosus of right ventricle; passes upward & left before dividing into right & left pulmonary arteries beneath the aortic arch.',
          blood: 'Deoxygenated blood destined for alveolar gas exchange.',
          nerve: 'Autonomic cardiac plexus.',
          clinical: 'Ligamentum arteriosum connects left pulmonary artery to aortic arch (remnant of ductus arteriosus). Saddle embolus here causes sudden shock & obstructive arrest.'
        },
        {
          id: 'ra', num: 4, x: 31, y: 52,
          name: 'Right Atrium',
          latin: 'Atrium dextrum',
          relations: 'Forms right border of the heart. Divided internally by crista terminalis into smooth sinus venarum and ridged pectinate wall.',
          blood: 'Receives SVC, IVC, and coronary sinus. Supplied mainly by right coronary artery (RCA).',
          nerve: 'Contains SA node (upper crista terminalis) and AV node (triangle of Koch).',
          clinical: 'Triangle of Koch (septal tricuspid leaflet, tendon of Todaro, coronary sinus ostium) locates the AV node during electrophysiology procedures.'
        },
        {
          id: 'tricuspid', num: 5, x: 36, y: 65,
          name: 'Tricuspid Valve',
          latin: 'Valva atrioventricularis dextra',
          relations: '3 cusps (anterior, posterior, septal) anchored via chordae tendineae to right ventricular papillary muscles.',
          blood: 'Avascular cusps nourished by direct diffusion from chamber blood.',
          nerve: 'No intrinsic somatic supply; annulus lies in fibrous cardiac skeleton.',
          clinical: 'Best auscultated at left lower sternal border (4th–5th ICS). Infective endocarditis of tricuspid valve is classic in IV drug users (pansystolic murmur louder on inspiration — Carvallo sign).'
        },
        {
          id: 'pulm-valve', num: 6, x: 47, y: 50,
          name: 'Pulmonary Valve',
          latin: 'Valva trunci pulmonalis',
          relations: 'Semilunar valve with 3 cusps (anterior, left, right) at outflow tract of right ventricle.',
          blood: 'Nourished by diffusion; no chordae tendineae.',
          nerve: 'Cardiac fibrous ring.',
          clinical: 'Best heard at left 2nd intercostal space. Contributes to P2 component of S2; physiological splitting widens on inspiration.'
        },
        {
          id: 'rv', num: 7, x: 43, y: 74,
          name: 'Right Ventricle',
          latin: 'Ventriculus dexter',
          relations: 'Forms most of the anterior (sternocostal) surface of the heart. Contains trabeculae carneae and moderator band (septomarginal trabecula).',
          blood: 'RCA (acute marginal branch) supplies most of RV; LAD supplies anterior strip.',
          nerve: 'Right bundle branch travels within the moderator band to the anterior papillary muscle.',
          clinical: 'Normal systolic pressure ~25 mmHg (much thinner wall than LV). RV infarction complicates inferior MI → hypotension, raised JVP, clear lungs (avoid nitrates!).'
        },
        {
          id: 'la', num: 8, x: 66, y: 45,
          name: 'Left Atrium',
          latin: 'Atrium sinistrum',
          relations: 'Forms most of the base (posterior surface) of the heart, lying directly anterior to the esophagus.',
          blood: 'Receives 4 valveless pulmonary veins with oxygenated blood.',
          nerve: 'Autonomic plexus around pulmonary vein ostia.',
          clinical: 'Enlargement (e.g., mitral stenosis) compresses esophagus → dysphagia, and left recurrent laryngeal nerve → hoarseness. Most common source of atrial fibrillation thromboemboli (left atrial appendage).'
        },
        {
          id: 'mitral', num: 9, x: 64, y: 55,
          name: 'Mitral (Bicuspid) Valve',
          latin: 'Valva atrioventricularis sinistra',
          relations: '2 cusps (anterior larger, posterior smaller) tethered by chordae tendineae to anterior and posterior papillary muscles.',
          blood: 'Diffusion from blood; posteromedial papillary muscle supplied ONLY by PDA (vulnerable in MI!).',
          nerve: 'Fibrous skeleton.',
          clinical: 'Heard at apex (left 5th ICS, midclavicular line). Rheumatic heart disease classically causes fish-mouth mitral stenosis (mid-diastolic rumbling murmur with opening snap).'
        },
        {
          id: 'aortic-valve', num: 10, x: 55, y: 54,
          name: 'Aortic Valve',
          latin: 'Valva aortae',
          relations: '3 semilunar cusps (right, left, non-coronary); right and left aortic sinuses give rise to RCA and LCA.',
          blood: 'Coronary arteries fill mainly during ventricular diastole when aortic cusps recoil closed.',
          nerve: 'Cardiac skeleton.',
          clinical: 'Heard at right 2nd ICS. Calcific aortic stenosis causes SAD triad (Syncope, Angina, Dyspnea) and crescendo-decrescendo systolic murmur radiating to carotids.'
        },
        {
          id: 'lv', num: 11, x: 71, y: 70,
          name: 'Left Ventricle & Myocardium',
          latin: 'Ventriculus sinister',
          relations: 'Thickest chamber (~3× RV wall) forming cardiac apex, left border, and diaphragmatic surface.',
          blood: 'LAD (anterior wall & apex), LCX (lateral wall), PDA (inferior wall).',
          nerve: 'Left bundle branch & Purkinje subendocardial network.',
          clinical: 'Endocardium is most vulnerable to ischemia. Concentric hypertrophy occurs in hypertension/aortic stenosis; eccentric hypertrophy occurs in volume overload (AR/MR).'
        },
        {
          id: 'iv-septum', num: 12, x: 58, y: 72,
          name: 'Interventricular Septum',
          latin: 'Septum interventriculare',
          relations: 'Upper thin membranous part and lower thick muscular part separating RV and LV.',
          blood: 'Anterior 2/3 by septal perforators of LAD; posterior 1/3 by PDA.',
          nerve: 'AV bundle (Bundle of His) divides into RBB & LBB just beneath the membranous septum.',
          clinical: 'Membranous portion is the most common site for congenital Ventricular Septal Defect (VSD), causing a harsh holosystolic murmur at the left sternal border.'
        },
        {
          id: 'ivc', num: 13, x: 29, y: 82,
          name: 'Inferior Vena Cava (IVC)',
          latin: 'Vena cava inferior',
          relations: 'Pierces central tendon of diaphragm at T8 vertebral level and enters inferior-posterior right atrium.',
          blood: 'Venous return from abdomen, pelvis, and lower limbs.',
          nerve: 'Right phrenic nerve accompanies IVC through the T8 caval hiatus.',
          clinical: 'T8 mnemonic: "I8 10 eggs at 12" (IVC at T8, Esophagus at T10, Aorta at T12). IVC valve (Eustachian) directs fetal blood toward foramen ovale.'
        }
      ]
    },
    {
      id: 'brain',
      shortTitle: 'Brain (Sagittal)',
      system: 'Central Nervous System · Neuroanatomy',
      title: 'Human Brain — Midsagittal Section',
      type: 'image',
      image: 'assets/brain.jpg',
      alt: 'Midsagittal cross section of the human brain showing cerebral lobes, corpus callosum, diencephalon, brainstem, and cerebellum',
      structures: [
        {
          id: 'frontal-lobe', num: 1, x: 22, y: 31,
          name: 'Frontal Lobe (Medial Surface)',
          latin: 'Lobus frontalis',
          relations: 'Lies anterior to central sulcus and superior to corpus callosum (cingulate gyrus runs just above corpus callosum).',
          blood: 'Anterior Cerebral Artery (ACA) supplies medial surface.',
          nerve: 'Controls executive function, personality, motor planning, and voluntary movement.',
          clinical: 'ACA stroke causes contralateral lower-limb weakness & sensory loss > upper limb, plus urinary incontinence (paracentral lobule) and abulia.'
        },
        {
          id: 'parietal-lobe', num: 2, x: 53, y: 18,
          name: 'Parietal Lobe (Paracentral Lobule)',
          latin: 'Lobus parietalis',
          relations: 'Between central sulcus anteriorly and parieto-occipital sulcus posteriorly.',
          blood: 'Medial surface supplied by ACA; lateral surface by MCA.',
          nerve: 'Primary somatosensory cortex for the lower limb and perineum.',
          clinical: 'Non-dominant parietal lesion → contralateral hemineglect; dominant angular gyrus lesion → Gerstmann syndrome (acalculia, agraphia, finger agnosia, L-R confusion).'
        },
        {
          id: 'occipital-lobe', num: 3, x: 81, y: 47,
          name: 'Occipital Lobe (Visual Cortex)',
          latin: 'Lobus occipitalis',
          relations: 'Posterior to parieto-occipital sulcus; contains calcarine sulcus (primary visual cortex, Brodmann area 17).',
          blood: 'Posterior Cerebral Artery (PCA) — macular pole has dual collateral from MCA.',
          nerve: 'Processes visual input via optic radiations.',
          clinical: 'Unilateral PCA infarct causes contralateral homonymous hemianopia with macular sparing.'
        },
        {
          id: 'corpus-callosum', num: 4, x: 44, y: 34,
          name: 'Corpus Callosum',
          latin: 'Corpus callosum',
          relations: 'Largest commissural white matter tract (rostrum, genu, body, splenium) forming the roof of the lateral ventricles.',
          blood: 'Pericallosal branch of ACA (splenium also supplied by PCA).',
          nerve: 'Connects corresponding cortical regions of left and right hemispheres.',
          clinical: 'Splenium lesion → alexia without agraphia (patient can write but cannot read). Marchiafava-Bignami disease causes callosal demyelination in chronic alcoholism.'
        },
        {
          id: 'thalamus', num: 5, x: 47, y: 47,
          name: 'Thalamus',
          latin: 'Thalamus',
          relations: 'Paired ovoid grey matter nuclei forming lateral walls of the third ventricle; joined across midline by interthalamic adhesion.',
          blood: 'Posterior communicating and posterior cerebral perforating arteries.',
          nerve: 'Master relay station for all sensory pathways EXCEPT olfaction (VPL: body, VPM: face, LGN: vision, MGN: hearing).',
          clinical: 'Thalamic stroke (Dejerine-Roussy syndrome) causes contralateral hemisensory loss followed by severe burning dysesthetic pain (thalamic pain syndrome).'
        },
        {
          id: 'hypothalamus', num: 6, x: 40, y: 62,
          name: 'Hypothalamus & Pituitary Gland',
          latin: 'Hypothalamus et hypophysis',
          relations: 'Lies inferior to thalamus, forming floor of 3rd ventricle. Connected to pituitary via infundibulum inside sella turcica.',
          blood: 'Circle of Willis branches; hypophyseal portal system feeds anterior pituitary.',
          nerve: 'Regulates temperature, hunger, thirst, circadian rhythm (SCN), autonomic tone, and endocrine axes.',
          clinical: 'Pituitary adenoma compresses the optic chiasm directly above → bitemporal hemianopia. Posterior pituitary damage causes central diabetes insipidus (ADH deficiency).'
        },
        {
          id: 'pineal', num: 7, x: 57, y: 51,
          name: 'Pineal Gland',
          latin: 'Glandula pinealis',
          relations: 'Epithalamic structure posterior to 3rd ventricle, superior to superior colliculi.',
          blood: 'Posterior choroidal arteries (branch of PCA).',
          nerve: 'Sympathetic innervation from superior cervical ganglion.',
          clinical: 'Secretes melatonin. Pinealoma compresses dorsal midbrain (tectum) → Parinaud syndrome (upward gaze palsy, convergence-retraction nystagmus) + obstructive hydrocephalus.'
        },
        {
          id: 'midbrain', num: 8, x: 53, y: 57,
          name: 'Midbrain (Mesencephalon)',
          latin: 'Mesencephalon',
          relations: 'Connects diencephalon to pons; traversed by cerebral aqueduct (of Sylvius).',
          blood: 'PCA and superior cerebellar artery perforators.',
          nerve: 'Contains CN III (oculomotor) & CN IV (trochlear) nuclei, substantia nigra, red nucleus.',
          clinical: 'CN III palsy → "down and out" eye, ptosis, mydriasis. Weber syndrome (paramedian midbrain stroke): ipsilateral CN III palsy + contralateral hemiparesis.'
        },
        {
          id: 'pons', num: 9, x: 50, y: 68,
          name: 'Pons',
          latin: 'Pons',
          relations: 'Bulging middle brainstem segment anterior to 4th ventricle; connects to cerebellum via middle cerebellar peduncle.',
          blood: 'Pontine perforators of basilar artery.',
          nerve: 'Houses CN V, VI, VII, VIII nuclei and pontine respiratory centers.',
          clinical: 'Rapid sodium correction causes Osmotic Demyelination Syndrome (central pontine myelinolysis) → locked-in syndrome (preserved vertical eye movement & consciousness).'
        },
        {
          id: 'medulla', num: 10, x: 57, y: 81,
          name: 'Medulla Oblongata',
          latin: 'Medulla oblongata',
          relations: 'Continuous inferiorly with spinal cord at foramen magnum. Contains pyramids (corticospinal decussation).',
          blood: 'Anterior spinal artery (medial) and PICA (lateral).',
          nerve: 'Houses CN IX, X, XI, XII nuclei plus vital respiratory & vasomotor centers.',
          clinical: 'Lateral medullary (Wallenberg) syndrome from PICA occlusion → dysphagia, hoarseness (nucleus ambiguus), ipsilateral Horner syndrome, ipsilateral facial & contralateral body pain/temp loss.'
        },
        {
          id: 'cerebellum', num: 11, x: 70, y: 65,
          name: 'Cerebellum (Arbor Vitae)',
          latin: 'Cerebellum',
          relations: 'Occupies posterior cranial fossa beneath tentorium cerebelli. Shows branching white matter ("tree of life").',
          blood: 'SCA, AICA, and PICA.',
          nerve: 'Coordinates ipsilateral balance, posture, smooth muscle tone, and motor timing.',
          clinical: 'Cerebellar lesions cause IPSILATERAL signs: DANISH (Dysdiadochokinesia, Ataxia, Nystagmus, Intention tremor, Slurred speech, Hypotonia).'
        }
      ]
    },
    {
      id: 'lungs',
      shortTitle: 'Lungs & Trachea',
      system: 'Respiratory System · Thorax',
      title: 'Respiratory System — Trachea, Bronchial Tree & Lungs',
      type: 'image',
      image: 'assets/lungs.jpg',
      alt: 'Anterior view of larynx, trachea, right three-lobed lung, left cutaway bronchial tree, and thoracic diaphragm',
      structures: [
        {
          id: 'larynx', num: 1, x: 50, y: 17,
          name: 'Larynx (Thyroid & Cricoid Cartilage)',
          latin: 'Larynx',
          relations: 'Lies from C3–C6. Cricoid is the only complete signet-ring cartilage in the airway.',
          blood: 'Superior & inferior laryngeal arteries.',
          nerve: 'All intrinsic muscles supplied by recurrent laryngeal nerve EXCEPT cricothyroid (external branch of superior laryngeal nerve).',
          clinical: 'Emergency surgical airway (cricothyrotomy) pierces the cricothyroid membrane between thyroid and cricoid cartilages.'
        },
        {
          id: 'trachea', num: 2, x: 50, y: 31,
          name: 'Trachea (Hyaline C-Rings)',
          latin: 'Trachea',
          relations: 'Extends from C6 to T4/T5 (~10–12 cm). Posterior wall lacks cartilage (trachealis muscle abuts esophagus).',
          blood: 'Inferior thyroid arteries.',
          nerve: 'Vagus nerve (CN X) and sympathetic trunk.',
          clinical: 'Lined by pseudostratified ciliated columnar epithelium with goblet cells. Tracheomalacia or tension pneumothorax shifts the trachea away from the affected side.'
        },
        {
          id: 'carina', num: 3, x: 50, y: 42,
          name: 'Carina (Tracheal Bifurcation)',
          latin: 'Carina tracheae',
          relations: 'Sternal angle level (T4/T5, angle of Louis). Most sensitive cough-reflex ridge in the airway.',
          blood: 'Bronchial arteries.',
          nerve: 'Vagus nerve (CN X) afferent cough arc.',
          clinical: 'Right mainstem bronchus is wider, shorter, and more vertical → aspirated foreign bodies & misplaced ET tubes enter the RIGHT side preferentially. Splaying of carina suggests LA enlargement or subcarinal nodes.'
        },
        {
          id: 'r-sup-lobe', num: 4, x: 33, y: 40,
          name: 'Right Superior Lobe',
          latin: 'Lobus superior pulmonis dextri',
          relations: 'Apex projects ~2.5 cm above medial clavicle (protected by Sibson fascia).',
          blood: 'Right bronchial & pulmonary arteries.',
          nerve: 'Pulmonary autonomic plexus.',
          clinical: 'Pancoast (superior sulcus) tumor compresses brachial plexus (C8–T1 → claw hand), sympathetic chain (Horner syndrome), and subclavian vessels.'
        },
        {
          id: 'horiz-fissure', num: 5, x: 28, y: 55,
          name: 'Horizontal (Minor) Fissure',
          latin: 'Fissura horizontalis',
          relations: 'Present ONLY in right lung; runs along 4th right costal cartilage separating superior and middle lobes.',
          blood: 'Visceral pleural arterial arcade.',
          nerve: 'Visceral pleura is insensitive to pain (autonomic only); parietal pleura is painful (intercostal/phrenic).',
          clinical: 'Fluid tracking into the horizontal fissure on upright CXR causes a "pseudotumor" opacity in heart failure.'
        },
        {
          id: 'r-mid-lobe', num: 6, x: 28, y: 63,
          name: 'Right Middle Lobe',
          latin: 'Lobus medius pulmonis dextri',
          relations: 'Lies between horizontal and oblique fissures anteriorly; adjacent to right heart border.',
          blood: 'Right pulmonary artery middle lobar branch.',
          nerve: 'Pulmonary plexus.',
          clinical: 'RML consolidation silhouettes (obscures) the RIGHT heart border on chest X-ray ("silhouette sign").'
        },
        {
          id: 'r-inf-lobe', num: 7, x: 20, y: 72,
          name: 'Right Inferior Lobe',
          latin: 'Lobus inferior pulmonis dextri',
          relations: 'Largest right lobe; projects mostly posteriorly below oblique fissure (T3 posteriorly to 6th rib anteriorly).',
          blood: 'Right pulmonary artery basal branches.',
          nerve: 'Pulmonary plexus.',
          clinical: 'Most common site for aspiration pneumonia in supine patients (superior segment of RLL).'
        },
        {
          id: 'l-bronchi', num: 8, x: 66, y: 52,
          name: 'Left Bronchial Tree (Cutaway)',
          latin: 'Arbor bronchialis sinister',
          relations: 'Left main bronchus is longer, narrower, and more horizontal (passes beneath aortic arch, anterior to esophagus).',
          blood: 'Left bronchial arteries (branch of descending thoracic aorta).',
          nerve: 'Vagus (bronchoconstriction via M3) & Sympathetic (bronchodilation via β2).',
          clinical: 'Terminal bronchioles mark end of conducting zone (anatomic dead space ~150 mL). Respiratory bronchioles begin gas exchange.'
        },
        {
          id: 'l-hilum', num: 9, x: 63, y: 46,
          name: 'Pulmonary Hilum & Vessels',
          latin: 'Hilum pulmonis',
          relations: 'Left hilum: Artery SUPERIOR to bronchus (remember "Left = Artery Above"); Right hilum: eparterial bronchus superior.',
          blood: 'Deoxygenated blood arrives via pulmonary arteries; oxygenated leaves via 2 pulmonary veins per side.',
          nerve: 'Vagus & sympathetic nerves enter here.',
          clinical: 'Bilateral hilar lymphadenopathy is a hallmark of sarcoidosis; unilateral hilar enlargement raises concern for bronchogenic carcinoma or primary TB (Ghon complex).'
        },
        {
          id: 'l-lung', num: 10, x: 77, y: 43,
          name: 'Left Lung (2 Lobes & Lingula)',
          latin: 'Pulmo sinister',
          relations: 'Only 1 oblique fissure dividing superior & inferior lobes. Features cardiac notch and lingula (analog of RML).',
          blood: 'Left pulmonary & bronchial vessels.',
          nerve: 'Pulmonary plexus.',
          clinical: 'Lingular consolidation obliterates the LEFT heart border on CXR. Note: pleura extends 2 ribs lower than lung border in midaxillary line (ribs 8 vs 10).'
        },
        {
          id: 'diaphragm', num: 11, x: 49, y: 73,
          name: 'Thoracic Diaphragm',
          latin: 'Diaphragma',
          relations: 'Primary muscle of inspiration; right dome sits higher (above liver). 3 major openings: IVC (T8), Esophagus (T10), Aorta (T12).',
          blood: 'Pericardiacophrenic, musculophrenic, and inferior phrenic arteries.',
          nerve: 'Phrenic nerve (C3, C4, C5 — "C3, 4, 5 keeps the diaphragm alive").',
          clinical: 'Diaphragmatic irritation refers pain to the C3–C5 shoulder tip (Kehr sign in splenic rupture). Phrenic injury causes paradoxical upward movement during inspiration ("sniff test").'
        }
      ]
    },
    {
      id: 'kidney',
      shortTitle: 'Kidney (Coronal)',
      system: 'Renal & Urinary System · Retroperitoneum',
      title: 'Human Kidney — Coronal Cross-Section',
      type: 'image',
      image: 'assets/kidney.jpg',
      alt: 'Coronal cross section of the human kidney showing cortex, medullary pyramids, calyces, pelvis, ureter, and renal vessels',
      structures: [
        {
          id: 'capsule', num: 1, x: 25, y: 36,
          name: 'Fibrous Renal Capsule',
          latin: 'Capsula fibrosa renis',
          relations: 'Tough inner collagen layer closely adhering to renal cortex; surrounded by perinephric fat, Gerota fascia, and paranephric fat.',
          blood: 'Capsular arterial twigs.',
          nerve: 'Renal autonomic plexus (sensitive to rapid distension/stretching).',
          clinical: 'Rapid stretching of the capsule in acute pyelonephritis or hydronephrosis causes dull flank pain & costovertebral angle tenderness.'
        },
        {
          id: 'cortex', num: 2, x: 26, y: 52,
          name: 'Renal Cortex',
          latin: 'Cortex renalis',
          relations: 'Outer granular reddish-brown zone housing glomeruli, PCT, DCT, and cortical collecting ducts.',
          blood: 'Receives ~90% of renal blood flow via interlobar → arcuate → interlobular arteries.',
          nerve: 'Sympathetic vasoconstrictor fibers (α1) & juxtaglomerular β1 receptors (renin release).',
          clinical: 'Acute tubular necrosis (ischemia) hits PCT & thick ascending limb hardest due to high ATP demand and low baseline oxygen tension at the corticomedullary junction.'
        },
        {
          id: 'pyramid', num: 3, x: 33, y: 44,
          name: 'Renal Pyramid (Medulla)',
          latin: 'Pyramides renales',
          relations: '6–10 striated triangular cones housing Loops of Henle, vasa recta, and medullary collecting ducts; apex forms renal papilla.',
          blood: 'Vasa recta (maintains hyperosmolar countercurrent gradient).',
          nerve: 'Minimal autonomic supply.',
          clinical: 'Renal papillary necrosis presents with gross hematuria and flank pain (remember POSTCARDS: Pyelonephritis, Obstruction, Sickle cell, TB, Cirrhosis, Analgesics, Renal vein thrombosis, Diabetes).'
        },
        {
          id: 'column', num: 4, x: 35, y: 34,
          name: 'Renal Column (of Bertin)',
          latin: 'Columnae renales',
          relations: 'Cortical tissue dipping inward between adjacent medullary pyramids, carrying interlobar vessels.',
          blood: 'Interlobar arteries and veins.',
          nerve: 'Follows interlobar vessels.',
          clinical: 'Hypertrophied column of Bertin can mimic a renal tumor on ultrasound — distinguished on CT/MRI because it enhances identically to normal cortex.'
        },
        {
          id: 'minor-calyx', num: 5, x: 43, y: 33,
          name: 'Minor Calyx',
          latin: 'Calices renales minores',
          relations: 'Cup-like funnel collecting urine dripping from each renal papilla.',
          blood: 'Segmental/interlobar branches.',
          nerve: 'Sensory stretch fibers.',
          clinical: 'Early blunting/cupping loss of minor calyces is the classic radiographic sign of chronic pyelonephritis and vesicoureteral reflux.'
        },
        {
          id: 'major-calyx', num: 6, x: 48, y: 43,
          name: 'Major Calyx',
          latin: 'Calices renales majores',
          relations: '2–3 major calyces formed by convergence of minor calyces; merge into renal pelvis.',
          blood: 'Renal arterial plexus.',
          nerve: 'Autonomic fibers (T10–L1 pain referral).',
          clinical: 'Staghorn calculi (struvite / magnesium ammonium phosphate from Proteus/Klebsiella urease-positive UTIs) cast and fill the entire major/minor calyceal system.'
        },
        {
          id: 'pelvis', num: 7, x: 56, y: 56,
          name: 'Renal Pelvis',
          latin: 'Pelvis renalis',
          relations: 'Most POSTERIOR structure at the renal hilum (V-A-P from anterior to posterior: Vein, Artery, Pelvis).',
          blood: 'Renal artery twigs.',
          nerve: 'T11–L1 sympathetic fibers.',
          clinical: 'Pelvi-ureteric junction (PUJ) is the most common congenital site of ureteric obstruction causing antenatal hydronephrosis.'
        },
        {
          id: 'renal-art', num: 8, x: 69, y: 46,
          name: 'Renal Artery',
          latin: 'Arteria renalis',
          relations: 'Branches directly from abdominal aorta at L1/L2 (right artery passes posterior to IVC). Middle structure at hilum (V-A-P).',
          blood: 'Delivers ~20–25% of total cardiac output (~1.1 L/min).',
          nerve: 'Periarterial renal nerve plexus.',
          clinical: 'Renal artery stenosis (atherosclerosis in older men, fibromuscular dysplasia in young women) causes secondary hypertension with unilateral small kidney & abdominal bruit.'
        },
        {
          id: 'renal-vein', num: 9, x: 68, y: 54,
          name: 'Renal Vein',
          latin: 'Vena renalis',
          relations: 'Most ANTERIOR structure at hilum. Left renal vein is longer and crosses anterior to aorta, beneath the SMA.',
          blood: 'Left renal vein also receives LEFT gonadal, left suprarenal, and left inferior phrenic veins!',
          nerve: 'None directly.',
          clinical: 'Left testicular varicocele (left > right) or "nutcracker syndrome" (left renal vein pinched between aorta and SMA). Sudden left varicocele in an older man suggests RCC invading the left renal vein.'
        },
        {
          id: 'ureter', num: 10, x: 68, y: 76,
          name: 'Ureter',
          latin: 'Ureter',
          relations: 'Retroperitoneal muscular tube (transitional epithelium / urothelium) crossing anterior to common iliac bifurcation & under uterine artery ("water under the bridge").',
          blood: 'Segmental supply: renal, gonadal, aorta, common/internal iliac, and vesical arteries.',
          nerve: 'Pain refers "loin to groin" (T11–L2).',
          clinical: '3 normal narrowings where kidney stones lodge: (1) PUJ, (2) Pelvic brim (iliac crossing), (3) UVJ (vesicoureteric junction — most common).'
        }
      ]
    },
    {
      id: 'gi',
      shortTitle: 'GI & Abdomen',
      system: 'Digestive System · Abdomen',
      title: 'Digestive Tract & Accessory Organs — Anterior View',
      type: 'image',
      image: 'assets/gi.jpg',
      alt: 'Anterior view of human digestive system including liver, gallbladder, stomach, spleen, pancreas, duodenum, small intestine, and colon',
      structures: [
        {
          id: 'esophagus', num: 1, x: 52, y: 11,
          name: 'Esophagus',
          latin: 'Oesophagus',
          relations: 'Enters abdomen via T10 diaphragmatic hiatus; lined by non-keratinized stratified squamous epithelium.',
          blood: 'Left gastric artery (distal 1/3); drains to both portal (left gastric) and systemic (azygos) veins.',
          nerve: 'Upper 1/3 striated (vagus somatic); lower 2/3 smooth (vagus autonomic + myenteric plexus).',
          clinical: 'Portal-systemic anastomosis at distal esophagus causes esophageal varices in cirrhosis. GERD leads to Barrett esophagus (intestinal metaplasia → adenocarcinoma risk).'
        },
        {
          id: 'liver', num: 2, x: 31, y: 21,
          name: 'Liver (Right & Left Lobes)',
          latin: 'Hepar',
          relations: 'Right upper quadrant beneath diaphragm. Anatomically divided by falciform ligament; functionally into 8 Couinaud segments by middle hepatic vein.',
          blood: 'Dual supply: ~75% portal vein (nutrients) + ~25% hepatic artery (oxygen). Drains via 3 hepatic veins into IVC.',
          nerve: 'Glisson capsule carries visceral pain stretch fibers (T7–T9).',
          clinical: 'Portal triad (bile duct, hepatic artery, portal vein) runs inside hepatoduodenal ligament — clamped in the Pringle maneuver to control liver bleeding.'
        },
        {
          id: 'gallbladder', num: 3, x: 30, y: 30,
          name: 'Gallbladder',
          latin: 'Vesica biliaris',
          relations: 'Lies in cystic fossa beneath right liver lobe; fundus meets tip of right 9th costal cartilage (midclavicular line).',
          blood: 'Cystic artery (usually from right hepatic artery inside Calot triangle).',
          nerve: 'Sympathetic (right phrenic C3–C5 irritation → referred right shoulder tip pain).',
          clinical: 'Murphy sign (inspiratory arrest during RUQ palpation) indicates acute cholecystitis. Calot triangle borders: cystic duct, common hepatic duct, inferior border of liver.'
        },
        {
          id: 'cbd', num: 4, x: 41, y: 32,
          name: 'Common Bile Duct & Portal Triad',
          latin: 'Ductus choledochus',
          relations: 'Cystic duct + common hepatic duct form CBD, which unites with main pancreatic duct at Ampulla of Vater (2nd part of duodenum).',
          blood: 'Gastroduodenal and right hepatic arteries.',
          nerve: 'Autonomic biliary sphincter (of Oddi).',
          clinical: 'Charcot triad (Fever, Jaundice, RUQ pain) = ascending cholangitis. Add altered mental status + hypotension = Reynolds pentad (medical emergency!).'
        },
        {
          id: 'stomach', num: 5, x: 64, y: 29,
          name: 'Stomach',
          latin: 'Gaster',
          relations: 'Cardia, fundus, body, pyloric antrum & canal. Note: lesser curvature supplied by left & right gastric arteries.',
          blood: 'Celiac trunk branches (gastric, gastroepiploic, short gastric arteries).',
          nerve: 'Vagus nerve (stimulates parietal acid via M3/gastrin/histamine); T6–T9 sympathetic.',
          clinical: 'Posterior gastric ulcer can erode into splenic artery → massive bleeding; anterior duodenal ulcer perforates → pneumoperitoneum (free air under diaphragm).'
        },
        {
          id: 'spleen', num: 6, x: 78, y: 28,
          name: 'Spleen',
          latin: 'Lien',
          relations: 'Lies in left hypochondrium beneath ribs 9–11 (axis along 10th rib). Intraperitoneal.',
          blood: 'Splenic artery (branch of celiac trunk — tortuous course along top of pancreas).',
          nerve: 'Celiac plexus.',
          clinical: 'Most commonly injured organ in blunt abdominal trauma (left lower rib fracture). Post-splenectomy patients need vaccines against encapsulated bugs (SHiN: S. pneumoniae, H. influenzae, N. meningitidis).'
        },
        {
          id: 'pancreas', num: 7, x: 59, y: 36,
          name: 'Pancreas',
          latin: 'Pancreas',
          relations: 'Note: shown exposed here for teaching; in life it is RETROPERITONEAL (except tail) lying posterior to the stomach, head cradled in C-loop of duodenum.',
          blood: 'Pancreaticoduodenal arcades (head) & splenic artery branches (body/tail).',
          nerve: 'Celiac & superior mesenteric plexuses.',
          clinical: 'Head tumors cause painless obstructive jaundice + palpable gallbladder (Courvoisier law). Acute pancreatitis causes epigastric pain radiating straight to the back (↑ lipase > amylase).'
        },
        {
          id: 'duodenum', num: 8, x: 35, y: 39,
          name: 'Duodenum (C-Loop)',
          latin: 'Duodenum',
          relations: '4 parts (D1 superior intraperitoneal; D2–D4 retroperitoneal). Ampulla of Vater opens into D2.',
          blood: 'Foregut/midgut junction at D2: gastroduodenal (celiac) above, inferior pancreaticoduodenal (SMA) below.',
          nerve: 'Vagus & splanchnic nerves.',
          clinical: 'Ligament of Treitz (suspensory ligament) at duodenojejunal flexure separates Upper GI bleed from Lower GI bleed.'
        },
        {
          id: 'trans-colon', num: 9, x: 47, y: 52,
          name: 'Transverse Colon',
          latin: 'Colon transversum',
          relations: 'Intraperitoneal segment suspended by transverse mesocolon; features haustra, taeniae coli, and epiploic appendages.',
          blood: 'Proximal 2/3 by middle colic (SMA); distal 1/3 by left colic (IMA) — Griffith watershed point.',
          nerve: 'Vagus (proximal 2/3) & pelvic splanchnics S2–S4 (distal 1/3).',
          clinical: 'Splenic flexure (Griffith point) is a classic watershed area prone to ischemic colitis in low-flow states.'
        },
        {
          id: 'small-int', num: 10, x: 49, y: 64,
          name: 'Jejunum & Ileum',
          latin: 'Jejunum et ileum',
          relations: 'Intraperitoneal coils suspended by the mesentery. Jejunum has taller plicae circulares & fewer arcades; ileum has Peyer patches & more fat.',
          blood: 'Superior Mesenteric Artery (SMA) jejunal & ileal branches.',
          nerve: 'Superior mesenteric plexus & vagus.',
          clinical: 'Terminal ileum absorbs Vitamin B12 (with intrinsic factor) and bile salts. Crohn disease favors terminal ileum (skip lesions, transmural inflammation).'
        },
        {
          id: 'cecum', num: 11, x: 25, y: 73,
          name: 'Cecum',
          latin: 'Caecum',
          relations: 'Blind intraperitoneal pouch in right iliac fossa below ileocecal valve.',
          blood: 'Ileocolic artery (SMA).',
          nerve: 'Superior mesenteric plexus.',
          clinical: 'Widest part of the colon (highest wall tension by Laplace law → most likely segment to perforate in distal bowel obstruction).'
        },
        {
          id: 'appendix', num: 12, x: 34, y: 80,
          name: 'Vermiform Appendix',
          latin: 'Appendix vermiformis',
          relations: 'Base lies at McBurney point (junction of lateral 1/3 and medial 2/3 of right ASIS-to-umbilicus line). Most common tip position: retrocecal.',
          blood: 'Appendicular artery (end-artery branch of ileocolic artery — zero collateral!).',
          nerve: 'Initial pain T10 (periumbilical); shifts to RLQ once parietal peritoneum inflames.',
          clinical: 'Acute appendicitis: classic migratory pain (umbilicus → RLQ), anorexia, nausea, Rovsing/psoas/obturator signs.'
        },
        {
          id: 'asc-colon', num: 13, x: 22, y: 57,
          name: 'Ascending Colon',
          latin: 'Colon ascendens',
          relations: 'Secondarily retroperitoneal rising from cecum to hepatic (right colic) flexure.',
          blood: 'Right colic & ileocolic branches of SMA.',
          nerve: 'Vagus & superior mesenteric plexus.',
          clinical: 'Right-sided colon cancers classically present late with iron-deficiency anemia / occult bleeding rather than obstruction.'
        },
        {
          id: 'desc-colon', num: 14, x: 75, y: 62,
          name: 'Descending Colon',
          latin: 'Colon descendens',
          relations: 'Secondarily retroperitoneal descending from splenic flexure to left iliac fossa.',
          blood: 'Left colic artery (IMA).',
          nerve: 'Pelvic splanchnic nerves (S2–S4) & inferior mesenteric plexus.',
          clinical: 'Left-sided colon cancers present earlier with "apple-core" obstruction, altered bowel habits, and hematochezia.'
        },
        {
          id: 'sigmoid', num: 15, x: 50, y: 86,
          name: 'Sigmoid Colon & Rectum',
          latin: 'Colon sigmoideum et rectum',
          relations: 'Sigmoid is intraperitoneal (S-shaped); rectum begins at S3 and becomes retro/subperitoneal.',
          blood: 'Sigmoid & superior rectal arteries (IMA). Middle/inferior rectal from internal iliac (portal-systemic shunt!).',
          nerve: 'Pelvic splanchnics (S2–S4).',
          clinical: 'Sigmoid diverticulosis (left lower quadrant "left-sided appendicitis") and sigmoid volvulus ("coffee bean" sign on AXR). Sudeck point = rectosigmoid watershed.'
        }
      ]
    },
    {
      id: 'skull',
      shortTitle: 'Skull (Lateral)',
      system: 'Osteology · Head & Neck',
      title: 'Human Skull — Norma Lateralis',
      type: 'image',
      image: 'assets/skull.jpg',
      alt: 'Color-coded lateral view of the human skull illustrating cranial bones, sutures, pterion, zygomatic arch, maxilla, and mandible',
      structures: [
        {
          id: 'frontal', num: 1, x: 34, y: 25,
          name: 'Frontal Bone',
          latin: 'Os frontale',
          relations: 'Forms forehead, superior orbital rims, and anterior cranial fossa floor. Contains frontal paranasal sinus.',
          blood: 'Supraorbital & supratrochlear branches of ophthalmic artery.',
          nerve: 'Supraorbital & supratrochlear nerves (CN V1).',
          clinical: 'Frontal sinusitis causes forehead headache worse on bending forward; can spread posteriorly into anterior cranial fossa (epidural abscess).'
        },
        {
          id: 'coronal-suture', num: 2, x: 45, y: 22,
          name: 'Coronal Suture',
          latin: 'Sutura coronalis',
          relations: 'Joins frontal bone anteriorly to paired parietal bones posteriorly. Meets sagittal suture at Bregma (anterior fontanelle).',
          blood: 'Diploic & meningeal vessels.',
          nerve: 'Dural branches of CN V.',
          clinical: 'Premature fusion (bicoronal craniosynostosis) causes brachycephaly; anterior fontanelle normally closes by 18–24 months.'
        },
        {
          id: 'parietal', num: 3, x: 63, y: 25,
          name: 'Parietal Bone',
          latin: 'Os parietale',
          relations: 'Paired flat bones forming cranial vault roof & lateral walls; crossed by superior & inferior temporal lines.',
          blood: 'Middle meningeal artery runs along its inner table.',
          nerve: 'Inner dura supplied by meningeal branches of V2/V3.',
          clinical: 'Common site for linear skull fractures and underlying cephalhematoma (subperiosteal bleed limited by suture lines!) vs caput succedaneum.'
        },
        {
          id: 'pterion', num: 4, x: 41, y: 41,
          name: 'Pterion (High-Yield Landmark)',
          latin: 'Pterion',
          relations: 'H-shaped junction of 4 bones: Frontal, Parietal, Temporal (squamous), and Greater wing of Sphenoid.',
          blood: 'ANTERIOR branch of Middle Meningeal Artery passes directly deep to pterion.',
          nerve: 'Overlies Sylvian fissure / middle cerebral artery territory.',
          clinical: 'Thinnest part of the lateral skull! Lateral head trauma → MMA rupture → Epidural (extradural) hematoma (biconvex lens shape on CT, does NOT cross sutures, classic "lucid interval").'
        },
        {
          id: 'sphenoid', num: 5, x: 41, y: 49,
          name: 'Greater Wing of Sphenoid',
          latin: 'Ala major ossis sphenoidalis',
          relations: 'Forms lateral wall of orbit, middle cranial fossa floor, and infratemporal fossa roof.',
          blood: 'Middle meningeal & maxillary artery branches.',
          nerve: 'Contains Foramen Rotundum (V2), Ovale (V3), and Spinosum (MMA).',
          clinical: 'Remember "ROS" from anterior to posterior: Rotundum (V2), Ovale (V3), Spinosum (MMA).'
        },
        {
          id: 'temporal', num: 6, x: 55, y: 48,
          name: 'Temporal Bone',
          latin: 'Os temporale',
          relations: 'Squamous, tympanic, mastoid, petrous, and styloid parts; houses middle and inner ear structures.',
          blood: 'Superficial temporal, posterior auricular, & internal auditory arteries.',
          nerve: 'Traversed by CN VII (facial canal) and CN VIII.',
          clinical: 'Petrous temporal fracture causes CSF otorrhea, Battle sign (mastoid ecchymosis), hemotympanum, and CN VII palsy.'
        },
        {
          id: 'squamous-suture', num: 7, x: 56, y: 38,
          name: 'Squamous Suture',
          latin: 'Sutura squamosa',
          relations: 'Arched suture overlapping squamous temporal bone onto lower parietal bone.',
          blood: 'Middle temporal vessels.',
          nerve: 'CN V3 meningeal twigs.',
          clinical: 'Overlapping bevel helps resist inward displacement during mild lateral blows.'
        },
        {
          id: 'occipital', num: 8, x: 80, y: 52,
          name: 'Occipital Bone',
          latin: 'Os occipitale',
          relations: 'Forms posterior cranial fossa & encloses foramen magnum; features external occipital protuberance (inion).',
          blood: 'Occipital artery (ECA branch).',
          nerve: 'Greater occipital nerve (C2 dorsal ramus) & CN XII (hypoglossal canal).',
          clinical: 'Posterior fossa bleed risks tonsillar herniation through foramen magnum → Cushing triad (hypertension, bradycardia, irregular breathing).'
        },
        {
          id: 'lambdoid-suture', num: 9, x: 79, y: 44,
          name: 'Lambdoid Suture',
          latin: 'Sutura lambdoidea',
          relations: 'Joins parietal bones to occipital bone; meets sagittal suture at Lambda (posterior fontanelle, closes at 2–3 months).',
          blood: 'Occipital & posterior meningeal vessels.',
          nerve: 'C2/C3 dural supply.',
          clinical: 'Common location for Wormian (sutural) accessory bones (seen in osteogenesis imperfecta & cleidocranial dysostosis).'
        },
        {
          id: 'eam', num: 10, x: 57, y: 61,
          name: 'External Acoustic Meatus',
          latin: 'Meatus acusticus externus',
          relations: 'Outer 1/3 cartilaginous, inner 2/3 bony; ends at tympanic membrane.',
          blood: 'Superficial temporal, posterior auricular, & maxillary arteries.',
          nerve: 'Auriculotemporal (V3) & Arnold nerve (CN X — ear-cleaning cough reflex!).',
          clinical: 'Pull pinna UP, BACK & OUT in adults (down & back in infants) to straighten the canal during otoscopy.'
        },
        {
          id: 'mastoid', num: 11, x: 61, y: 66,
          name: 'Mastoid Process',
          latin: 'Processus mastoideus',
          relations: 'Attachment for sternocleidomastoid, splenius capitis, & posterior belly of digastric. Absent in newborns!',
          blood: 'Posterior auricular & occipital arteries.',
          nerve: 'CN VII exits stylomastoid foramen just medial/anterior to it.',
          clinical: 'Because newborns lack a mastoid process, CN VII is superficial and vulnerable to forceps delivery injury. Mastoiditis causes boggy post-auricular swelling pushing pinna outward.'
        },
        {
          id: 'zygomatic', num: 12, x: 35, y: 57,
          name: 'Zygomatic Bone & Arch',
          latin: 'Os zygomaticum',
          relations: 'Forms cheek prominence, inferolateral orbital rim, and zygomatic arch (with temporal bone). Origin of masseter.',
          blood: 'Transverse facial & maxillary arteries.',
          nerve: 'Zygomaticofacial & zygomaticotemporal branches of CN V2.',
          clinical: 'Tripod (zygomaticomaxillary complex) fracture causes flattened cheek, trismus (masseter/coronoid impingement), and infraorbital paresthesia.'
        },
        {
          id: 'maxilla', num: 13, x: 25, y: 65,
          name: 'Maxilla',
          latin: 'Maxilla',
          relations: 'Forms upper jaw, hard palate anterior 3/4, orbital floor, and lateral nasal wall. Contains maxillary sinus.',
          blood: 'Infraorbital & superior alveolar branches of maxillary artery.',
          nerve: 'CN V2 (infraorbital nerve exits infraorbital foramen).',
          clinical: 'Le Fort I–III fractures classify midface instability. Orbital "blowout" fracture involves thin orbital floor (maxilla) trapping inferior rectus → restricted upward gaze & diplopia.'
        },
        {
          id: 'mandible', num: 14, x: 32, y: 85,
          name: 'Mandible & Mental Foramen',
          latin: 'Mandibula',
          relations: 'Strongest facial bone; U-shaped body & vertical ramus. Mental foramen lies beneath 2nd premolar tooth.',
          blood: 'Inferior alveolar artery (branch of maxillary artery).',
          nerve: 'Mental nerve (terminal sensory branch of inferior alveolar, CN V3) exits here.',
          clinical: 'Ring-shaped mandible usually fractures in TWO places (e.g., contralateral condylar neck + ipsilateral parasymphysis).'
        },
        {
          id: 'condyle', num: 15, x: 51, y: 60,
          name: 'Condylar Process (TMJ)',
          latin: 'Processus condylaris',
          relations: 'Articulates with mandibular fossa of temporal bone via fibrocartilage articular disc (Temporomandibular Joint).',
          blood: 'Superficial temporal & maxillary arteries.',
          nerve: 'Auriculotemporal nerve (CN V3).',
          clinical: 'TMJ dislocation moves condyle ANTERIORLY past articular eminence (open lock) — reduced by pressing down & back on lower molars.'
        }
      ]
    },
    {
      id: 'brachial',
      shortTitle: 'Brachial Plexus',
      system: 'Peripheral Nervous System · Upper Limb',
      title: 'Brachial Plexus (C5–T1) — Precision Interactive Schematic',
      type: 'svg',
      structures: [
        {
          id: 'roots-c56', num: 1,
          name: 'Upper Trunk (C5–C6)',
          latin: 'Truncus superior',
          relations: 'Formed by union of C5 and C6 anterior primary rami. Key site: Erb point (6 nerves meet!).',
          blood: 'Subclavian artery & thyrocervical trunk.',
          nerve: 'Gives suprascapular nerve (C5–C6) and nerve to subclavius.',
          clinical: 'ERB-DUCHENNE PALSY (excessive lateral neck traction during birth/fall): "Waiter\'s tip" deformity — arm adducted, internally rotated, extended, pronated (loss of deltoid, biceps, brachialis, supraspinatus).'
        },
        {
          id: 'root-c7', num: 2,
          name: 'Middle Trunk (C7)',
          latin: 'Truncus medius',
          relations: 'Continuation of C7 anterior primary ramus alone.',
          blood: 'Subclavian artery.',
          nerve: 'Contributes primarily to radial & median nerves (elbow, wrist, finger extensors).',
          clinical: 'C7 radiculopathy (commonest cervical disc herniation, C6–C7): weak triceps/wrist extension, lost triceps reflex, numbness in middle finger.'
        },
        {
          id: 'trunk-inf', num: 3,
          name: 'Lower Trunk (C8–T1)',
          latin: 'Truncus inferior',
          relations: 'Union of C8 and T1 rami passing over 1st rib posterior to subclavian artery.',
          blood: 'Subclavian artery directly anterior.',
          nerve: 'Feeds intrinsic muscles of the hand via ulnar & median nerves.',
          clinical: 'KLUMPKE PALSY (upward arm traction / Pancoast tumor): Total claw hand (intrinsic hand loss) ± Horner syndrome if T1 sympathetic fibers avulsed (ptosis, miosis, anhidrosis).'
        },
        {
          id: 'long-thoracic', num: 4,
          name: 'Long Thoracic Nerve (C5–C7)',
          latin: 'Nervus thoracicus longus',
          relations: 'Arises directly from ROOTS (C5, C6, C7) before trunks form; runs vertically on serratus anterior.',
          blood: 'Lateral thoracic artery.',
          nerve: 'Motor to Serratus Anterior ("SALT" = Serratus Anterior Long Thoracic).',
          clinical: 'Injury during axillary lymph node dissection or chest tube insertion → WINGING OF SCAPULA (especially pressing against wall) & cannot abduct arm above 90°.'
        },
        {
          id: 'musculocutaneous', num: 5,
          name: 'Musculocutaneous Nerve (C5–C7)',
          latin: 'Nervus musculocutaneus',
          relations: 'Terminal branch of Lateral Cord; pierces coracobrachialis muscle.',
          blood: 'Brachial artery.',
          nerve: 'Anterior arm flexors (BBC: Biceps, Brachialis, Coracobrachialis). Continues as lateral cutaneous nerve of forearm.',
          clinical: 'Injury causes weak elbow flexion & supination, plus numbness on lateral forearm.'
        },
        {
          id: 'axillary', num: 6,
          name: 'Axillary Nerve (C5–C6)',
          latin: 'Nervus axillaris',
          relations: 'From Posterior Cord; winds around SURGICAL NECK of humerus through quadrangular space with posterior circumflex humeral artery.',
          blood: 'Posterior circumflex humeral artery.',
          nerve: 'Deltoid, teres minor, and sensory "regimental badge" skin patch.',
          clinical: 'Injured in inferior shoulder dislocation or surgical neck fracture → flat shoulder, weak abduction (15°–90°), numb lateral shoulder.'
        },
        {
          id: 'radial', num: 7,
          name: 'Radial Nerve (C5–T1)',
          latin: 'Nervus radialis',
          relations: 'Largest Posterior Cord branch; travels in radial (spiral) groove of humeral midshaft with profunda brachii artery.',
          blood: 'Profunda brachii artery.',
          nerve: 'Posterior arm & forearm extensors (BEST: Brachioradialis, Extensors, Supinator, Triceps). Sensory to dorsal web space.',
          clinical: 'Midshaft humerus fracture → WRIST DROP (preserved elbow extension if injured distal to triceps branches!). Crutch palsy injures axilla (loses triceps too).'
        },
        {
          id: 'median', num: 8,
          name: 'Median Nerve (C5–T1)',
          latin: 'Nervus medianus',
          relations: 'Formed by lateral & medial cord roots; travels in cubital fossa & enters hand through CARPAL TUNNEL.',
          blood: 'Brachial & anterior interosseous arteries.',
          nerve: 'Most anterior forearm flexors + LOAF hand muscles (Lumbricals 1–2, Opponens, Abductor & Flexor pollicis brevis).',
          clinical: 'Carpal tunnel syndrome: numbness of lateral 3½ digits (spares palmar central patch via palmar cutaneous branch!). Elbow lesion → Hand of Benediction on making a fist & Ape Thumb.'
        },
        {
          id: 'ulnar', num: 9,
          name: 'Ulnar Nerve (C8–T1)',
          latin: 'Nervus ulnaris',
          relations: 'From Medial Cord; passes posterior to medial epicondyle ("funny bone") & enters hand via Guyon canal.',
          blood: 'Ulnar artery.',
          nerve: 'FCU, medial half of FDP, and MOST intrinsic hand muscles (interossei, hypothenar, lumbricals 3–4, adductor pollicis).',
          clinical: 'Wrist lesion → Claw Hand (worse than elbow injury — "ulnar paradox"!). Positive Froment sign (pinching paper flexes thumb IP joint via FPL instead of adductor pollicis).'
        }
      ]
    }
  ],

  resources: [
    // 1st Year Pre-Clinical
    { id: 'r1', phase: '1st Year', subject: 'Anatomy', type: 'Atlas & Guides', title: 'TeachMeAnatomy', desc: 'Crisp, structured MBBS-friendly breakdowns of every region with labeled diagrams and clinical correlations.', url: 'https://teachmeanatomy.info/' },
    { id: 'r2', phase: '1st Year', subject: 'Anatomy', type: 'Atlas & Quizzes', title: 'Kenhub Anatomy', desc: 'High-resolution histology & gross anatomy tutorials with spaced spotter quizzes.', url: 'https://www.kenhub.com/' },
    { id: 'r3', phase: '1st Year', subject: 'Physiology', type: 'Free Textbook', title: 'OpenStax Anatomy & Physiology', desc: 'Peer-reviewed open textbook covering organ physiology, homeostasis, and cellular mechanisms.', url: 'https://openstax.org/details/books/anatomy-and-physiology-2e' },
    { id: 'r4', phase: '1st Year', subject: 'Biochemistry', type: 'Concept Notes', title: 'StatPearls Biochemistry (NCBI)', desc: 'Free, up-to-date clinical biochemistry summaries for metabolic pathways, vitamins, and enzymes.', url: 'https://www.ncbi.nlm.nih.gov/books/NBK430685/' },
    { id: 'r5', phase: '1st Year', subject: 'Anatomy', type: '3D Reference', title: 'BioDigital Human', desc: 'Interactive 3D anatomical viewer for spatial understanding of thorax, abdomen, and neuroanatomy.', url: 'https://www.biodigital.com/' },
    // 2nd Year Para-Clinical
    { id: 'r6', phase: '2nd Year', subject: 'Pathology', type: 'Slide Atlas', title: 'PathologyOutlines', desc: 'Comprehensive free surgical pathology encyclopedia with gross and microscopic slide images.', url: 'https://www.pathologyoutlines.com/' },
    { id: 'r7', phase: '2nd Year', subject: 'Pathology', type: 'Gross & Micro', title: 'WebPath (Utah Med)', desc: 'Classic medical student collection of gross pathology photos, histopathology slides, and self-test quizzes.', url: 'https://webpath.med.utah.edu/' },
    { id: 'r8', phase: '2nd Year', subject: 'Pharmacology', type: 'Drug Reference', title: 'Medscape Drugs & Diseases', desc: 'Free mechanism-of-action summaries, dosing concepts, adverse effects, and interaction checker.', url: 'https://reference.medscape.com/drugs' },
    { id: 'r9', phase: '2nd Year', subject: 'Microbiology', type: 'Clinical Reference', title: 'CDC DPDx (Parasitology)', desc: 'Gold-standard diagnostic life-cycles and smear images for malaria, helminths, and protozoa.', url: 'https://www.cdc.gov/dpdx/' },
    // 3rd & Final Year Clinical
    { id: 'r10', phase: 'Clinical', subject: 'Radiology', type: 'Case Library', title: 'Radiopaedia', desc: 'Massive free peer-reviewed library of CXR, CT, MRI, and USG teaching cases for clinical postings.', url: 'https://radiopaedia.org/' },
    { id: 'r11', phase: 'Clinical', subject: 'Clinical Skills', type: 'OSCE & History', title: 'Geeky Medics', desc: 'Step-by-step clinical examination guides, OSCE checklists, ABG/ECG interpretation, and viva skills.', url: 'https://geekymedics.com/' },
    { id: 'r12', phase: 'Clinical', subject: 'Medicine', type: 'ECG Mastery', title: 'LITFL ECG Library', desc: 'Life in the Fast Lane — the best free ECG library for blocks, arrhythmias, ischemia, and electrolyte patterns.', url: 'https://litfl.com/ecg-library/' },
    { id: 'r13', phase: 'Clinical', subject: 'Dermatology', type: 'Image Atlas', title: 'DermNet NZ', desc: 'Extensive clinical dermatology photo database organized clearly by morphology and disease.', url: 'https://dermnetnz.org/' },
    { id: 'r14', phase: 'Clinical', subject: 'All Subjects', type: 'Evidence & Guidelines', title: 'NCBI Bookshelf / PubMed', desc: 'Free full-text clinical reviews, StatPearls modules, and peer-reviewed papers for deeper research.', url: 'https://www.ncbi.nlm.nih.gov/books/' }
  ],

  flashcards: [
    { id: 'f1', subject: 'Anatomy', q: 'Which vessel (artery) lies directly deep to the Pterion?', a: 'Anterior branch of the Middle Meningeal Artery (MMA).', pearl: 'Fracture here causes an epidural hematoma — biconvex lens on CT that does not cross suture lines.' },
    { id: 'f2', subject: 'Anatomy', q: 'Name the vertebral levels of the 3 major diaphragmatic hiatuses.', a: 'IVC: T8 · Esophagus: T10 · Aorta: T12.', pearl: 'Mnemonic: "I8 (IVC) 10 (Esophagus) Eggs at 12 (Aorta)".' },
    { id: 'f3', subject: 'Anatomy', q: 'What is the root value and clinical sign of Long Thoracic Nerve injury?', a: 'C5, C6, C7 — innervates Serratus Anterior → Winging of scapula.', pearl: 'Frequently injured during axillary lymph node clearance or chest tube placement.' },
    { id: 'f4', subject: 'Anatomy', q: 'What is the order of structures at the renal hilum (anterior → posterior)?', a: 'Vein → Artery → Pelvis (V–A–P).', pearl: 'Left renal vein is longer and receives left gonadal & left suprarenal veins.' },
    { id: 'f5', subject: 'Anatomy', q: 'Which muscle is the ONLY intrinsic laryngeal muscle NOT supplied by the Recurrent Laryngeal Nerve?', a: 'Cricothyroid muscle — supplied by the External branch of Superior Laryngeal Nerve.', pearl: 'Injury causes loss of high-pitched vocal tension.' },
    { id: 'f6', subject: 'Anatomy', q: 'Which artery supplies the posteromedial papillary muscle of the mitral valve?', a: 'Posterior Descending Artery (PDA) ONLY (single blood supply).', pearl: 'Anterolateral papillary muscle has dual supply (LAD + LCX), so posteromedial ruptures more often post-MI.' },
    { id: 'f7', subject: 'Physiology', q: 'What causes the physiological splitting of the second heart sound (S2) on inspiration?', a: 'Inspiration lowers intrathoracic pressure → ↑ venous return to RV → delayed P2 closure (while A2 occurs slightly earlier).', pearl: 'Fixed wide splitting of S2 is classic for Atrial Septal Defect (ASD).' },
    { id: 'f8', subject: 'Physiology', q: 'Where does the maximum reabsorption of filtered water, glucose, and Na+ occur in the nephron?', a: 'Proximal Convoluted Tubule (PCT) — ~65–70% of Na+/water and 100% of glucose.', pearl: 'Fanconi syndrome = global PCT transport defect (glycosuria, phosphaturia, aminoaciduria, RTA type 2).' },
    { id: 'f9', subject: 'Physiology', q: 'What shifts the Oxygen-Hemoglobin dissociation curve to the RIGHT?', a: 'CADET, face Right! ↑ CO2, ↑ Acid (↓ pH), ↑ 2,3-BPG, Exercise, ↑ Temperature.', pearl: 'Right shift lowers affinity = promotes O2 unloading at active tissues.' },
    { id: 'f10', subject: 'Biochemistry', q: 'What is the rate-limiting enzyme of Glycolysis vs Gluconeogenesis?', a: 'Glycolysis: Phosphofructokinase-1 (PFK-1) · Gluconeogenesis: Fructose-1,6-bisphosphatase.', pearl: 'Fructose-2,6-bisphosphate activates PFK-1 and inhibits F-1,6-BPase.' },
    { id: 'f11', subject: 'Biochemistry', q: 'Which vitamin deficiency causes Wernicke encephalopathy (triad)?', a: 'Vitamin B1 (Thiamine) deficiency. Triad: Confusion, Ophthalmoplegia, Ataxia.', pearl: 'ALWAYS give thiamine BEFORE dextrose in malnourished/alcoholic patients!' },
    { id: 'f12', subject: 'Biochemistry', q: 'What is the classic amino acid defect in Phenylketonuria (PKU)?', a: 'Deficiency of Phenylalanine Hydroxylase (or BH4 cofactor) → ↑ phenylalanine, musty odor.', pearl: 'Tyrosine becomes an essential amino acid in PKU.' },
    { id: 'f13', subject: 'Pathology', q: 'Name the 4 components of Tetralogy of Fallot (TOF).', a: 'PROVe: Pulmonary stenosis, RV hypertrophy, Overriding aorta, VSD.', pearl: 'Severity of pulmonary stenosis determines degree of cyanosis ("tet spells" relieved by squatting).' },
    { id: 'f14', subject: 'Pathology', q: 'What are the pathognomonic histologic findings of Hodgkin Lymphoma vs Aschoff bodies?', a: 'Hodgkin: Reed-Sternberg cells ("owl-eye", CD15+/CD30+). Rheumatic fever: Aschoff bodies with Anitschkow cells.', pearl: 'Acute rheumatic fever follows Group A Strep pharyngitis (molecular mimicry).' },
    { id: 'f15', subject: 'Pathology', q: 'What differentiates Nephrotic from Nephritic syndrome?', a: 'Nephrotic: >3.5 g/day proteinuria, hypoalbuminemia, edema, hyperlipidemia. Nephritic: hematuria, RBC casts, HTN, oliguria.', pearl: 'Most common cause of nephrotic syndrome in children = Minimal Change Disease.' },
    { id: 'f16', subject: 'Pharmacology', q: 'What is the mechanism of action and key toxicity of Loop Diuretics (Furosemide)?', a: 'Inhibit Na-K-2Cl cotransporter in thick ascending limb. Toxicity: OH DANG! (Ototoxicity, Hypokalemia, Dehydration, Allergy, Nephritis, Gout).', pearl: 'Unlike thiazides, loops "lose calcium" (useful in hypercalcemia).' },
    { id: 'f17', subject: 'Pharmacology', q: 'What is the specific antidote for Organophosphate, Heparin, Warfarin, and Opioid toxicity?', a: 'OP: Atropine + Pralidoxime · Heparin: Protamine sulfate · Warfarin: Vitamin K (+PCC) · Opioid: Naloxone.', pearl: 'Remember Acetaminophen antidote = N-acetylcysteine (replenishes glutathione).' },
    { id: 'f18', subject: 'Pharmacology', q: 'Which ATT (anti-tubercular) drug causes optic neuritis (red-green color blindness)?', a: 'Ethambutol ("E" for Eyes!).', pearl: 'Rifampicin: Red-orange secretions; Isoniazid: Peripheral neuropathy (give B6!); Pyrazinamide: Hyperuricemia/gout.' },
    { id: 'f19', subject: 'Microbiology', q: 'Which organisms are famously Urease-Positive (predispose to staghorn calculi)?', a: 'Proteus, Klebsiella, H. pylori, Ureaplasma, Nocardia, Cryptococcus, S. saprophyticus.', pearl: 'Mnemonic: "PeeCHUNKS".' },
    { id: 'f20', subject: 'Microbiology', q: 'How do you distinguish Staphylococcus aureus from S. epidermidis & S. saprophyticus?', a: 'All are Gram+ cocci in clusters, Catalase+. S. aureus is Coagulase+. S. epidermidis is Novobiocin SENSITIVE; S. saprophyticus is RESISTANT.', pearl: 'S. saprophyticus causes UTIs in sexually active young women.' },
    { id: 'f21', subject: 'Medicine', q: 'What is the Beck Triad of Cardiac Tamponade?', a: 'Hypotension, Distended neck veins (↑ JVP), Muffled heart sounds.', pearl: 'Look for electrical alternans on ECG and pulsus paradoxus (>10 mmHg SBP drop on inspiration).' },
    { id: 'f22', subject: 'Medicine', q: 'What is the classic ECG finding in Hyperkalemia (progressive)?', a: 'Tall peaked T waves → Prolonged PR → Flattened P wave → Wide QRS → Sine wave pattern.', pearl: 'First step to stabilize cardiac membrane: IV Calcium Gluconate!' },
    { id: 'f23', subject: 'Surgery', q: 'What is Charcot Triad vs Reynolds Pentad?', a: 'Charcot (Ascending Cholangitis): Fever, Jaundice, RUQ pain. Reynolds adds: Altered mental status + Hypotension.', pearl: 'Requires emergent biliary decompression (ERCP) + IV antibiotics.' },
    { id: 'f24', subject: 'Surgery', q: 'Where is McBurney point located?', a: 'Junction of lateral 1/3 and medial 2/3 of a line from the right ASIS to the umbilicus.', pearl: 'Corresponds to base of the appendix; tenderness peaks after inflammation reaches parietal peritoneum.' }
  ],

  mcqs: [
    {
      id: 'q1', subject: 'Anatomy',
      stem: 'A 24-year-old cyclist falls and strikes the side of his head. He loses consciousness briefly, wakes up talking normally for 2 hours, then rapidly deteriorates with a dilated right pupil. CT shows a biconvex hyperdensity that stops at the coronal suture. Which vessel is injured?',
      options: ['Bridging cortical veins', 'Anterior branch of middle meningeal artery', 'Middle cerebral artery', 'Anterior communicating artery'],
      answer: 1,
      exp: 'Classic Epidural (Extradural) Hematoma from pterion fracture tearing the anterior branch of the Middle Meningeal Artery. Lucid interval + biconvex lens shape bounded by suture lines.'
    },
    {
      id: 'q2', subject: 'Anatomy',
      stem: 'A patient presents after a right modified radical mastectomy with axillary dissection. When asked to push against a wall, the medial border of the right scapula protrudes prominently. Which nerve was injured?',
      options: ['Thoracodorsal nerve', 'Axillary nerve', 'Long thoracic nerve', 'Suprascapular nerve'],
      answer: 2,
      exp: 'The Long Thoracic Nerve (C5–C7) innervates Serratus Anterior ("SALT"). Injury causes winging of the scapula and difficulty abducting the arm past 90°.'
    },
    {
      id: 'q3', subject: 'Anatomy',
      stem: 'A 62-year-old smoker develops ptosis, miosis, anhidrosis on the right face, and wasting of the intrinsic muscles of the right hand (claw hand). Which structure is most likely invaded?',
      options: ['Upper trunk of brachial plexus (C5–C6)', 'Lower trunk of brachial plexus (C8–T1) & stellate ganglion', 'Radial nerve in spiral groove', 'Median nerve in carpal tunnel'],
      answer: 1,
      exp: 'A Pancoast (superior sulcus) lung tumor compresses the lower trunk (C8–T1 → Klumpke claw hand) and adjacent sympathetic chain/stellate ganglion (Horner syndrome).'
    },
    {
      id: 'q4', subject: 'Anatomy',
      stem: 'During an acute inferior wall myocardial infarction (RCA occlusion), a patient suddenly develops flash pulmonary edema and a new harsh holosystolic murmur at the apex. Which structure most likely ruptured?',
      options: ['Interventricular septum', 'Anterolateral papillary muscle', 'Posteromedial papillary muscle', 'Tricuspid valve chordae'],
      answer: 2,
      exp: 'The posteromedial papillary muscle has a SINGLE blood supply from the PDA (branch of RCA), making it prone to rupture in inferior MI, causing acute severe mitral regurgitation.'
    },
    {
      id: 'q5', subject: 'Anatomy',
      stem: 'A 58-year-old man experiences sudden-onset vertigo, hoarseness, dysphagia, ipsilateral facial pain/temperature loss, contralateral body pain/temperature loss, and ipsilateral Horner syndrome. Which artery is occluded?',
      options: ['Anterior spinal artery', 'Posterior inferior cerebellar artery (PICA)', 'Anterior cerebral artery', 'Superior cerebellar artery'],
      answer: 1,
      exp: 'Lateral Medullary (Wallenberg) syndrome is caused by PICA (or vertebral) occlusion. Hoarseness/dysphagia arises uniquely from nucleus ambiguus involvement.'
    },
    {
      id: 'q6', subject: 'Physiology',
      stem: 'A patient with severe metabolic acidosis develops deep, rapid breathing (Kussmaul respirations). How does this affect the oxygen-hemoglobin dissociation curve?',
      options: ['Shifts left due to low CO2 only', 'Shifts right due to elevated H+ (Bohr effect)', 'No change in P50', 'Decreases hemoglobin saturation ceiling to 50%'],
      answer: 1,
      exp: 'Acidemia (↑ H+, ↓ pH) shifts the curve to the RIGHT (CADET, face Right!), decreasing Hb affinity for O2 and facilitating oxygen delivery to tissues.'
    },
    {
      id: 'q7', subject: 'Pathology',
      stem: 'A 6-year-old child presents 2 weeks after an untreated sore throat with tea-colored urine, periorbital puffiness, and mild hypertension. Urinalysis shows dysmorphic RBCs and RBC casts. Most likely diagnosis?',
      options: ['Minimal change disease', 'Acute post-streptococcal glomerulonephritis', 'Membranous nephropathy', 'Diabetic glomerulosclerosis'],
      answer: 1,
      exp: 'Classic nephritic syndrome (hematuria, RBC casts, HTN, mild edema) 1–3 weeks post-GAS pharyngitis. Light microscopy shows hypercellular glomeruli; EM shows subepithelial humps.'
    },
    {
      id: 'q8', subject: 'Pharmacology',
      stem: 'A newly started pulmonary tuberculosis patient returns complaining of inability to distinguish red from green traffic lights and blurred vision. Which drug is responsible?',
      options: ['Isoniazid', 'Rifampicin', 'Pyrazinamide', 'Ethambutol'],
      answer: 3,
      exp: 'Ethambutol inhibits arabinosyl transferase and causes dose-dependent retrobulbar/optic neuritis ("E" for Eyes!). Baseline & serial visual acuity / color vision checks are vital.'
    },
    {
      id: 'q9', subject: 'Pharmacology',
      stem: 'An elderly patient with acute gout history and renal stones is treated with furosemide. Which electrolyte pattern is most likely to result?',
      options: ['Hyperkalemia and metabolic acidosis', 'Hypokalemia, metabolic alkalosis, and hyperuricemia', 'Hypercalcemia and hyponatremia', 'Hypernatremia and hypermagnesemia'],
      answer: 1,
      exp: 'Loop diuretics block NKCC2 → ↑ distal Na+ delivery/aldosterone → hypokalemia & metabolic alkalosis; they also compete with uric acid secretion → gout flare ("OH DANG!").'
    },
    {
      id: 'q10', subject: 'Microbiology',
      stem: 'A 28-year-old man presents with a large staghorn calculus filling his renal pelvis. Urine pH is 8.2 (markedly alkaline). Which organism is the most likely culprit?',
      options: ['Escherichia coli', 'Proteus mirabilis', 'Enterococcus faecalis', 'Streptococcus agalactiae'],
      answer: 1,
      exp: 'Proteus mirabilis produces urease, splitting urea into ammonia → alkaline urine → precipitates struvite (magnesium ammonium phosphate) staghorn stones.'
    },
    {
      id: 'q11', subject: 'Medicine',
      stem: 'A dialysis patient arrives with muscle weakness and a serum potassium of 7.4 mEq/L. ECG shows peaked T waves and widened QRS complexes. What is the IMMEDIATE first-line intervention?',
      options: ['Oral sodium zirconium', 'IV Regular Insulin + Dextrose', 'IV Calcium Gluconate', 'IV Furosemide'],
      answer: 2,
      exp: 'IV Calcium Gluconate is given FIRST to stabilize the myocardial cell membrane and prevent fatal VF/asystole (works within 1–3 minutes, does NOT lower serum K+!). Follow with insulin+dextrose to shift K+ inside.'
    },
    {
      id: 'q12', subject: 'Surgery',
      stem: 'A 68-year-old man presents with progressive painless jaundice, dark urine, pale stools, weight loss, and a palpable non-tender gallbladder. Which clinical rule describes this finding?',
      options: ['Murphy sign', 'Courvoisier law', 'Rovsing sign', 'Cullen sign'],
      answer: 1,
      exp: 'Courvoisier law: a palpable, non-tender gallbladder in a jaundiced patient is unlikely to be due to gallstones (chronic scarring prevents distension) — strongly suspect pancreatic head or periampullary carcinoma!'
    }
  ],

  mnemonics: [
    {
      subject: 'Neuroanatomy', title: 'Cranial Nerves (I–XII)',
      phrase: 'Oh, Oh, Oh, To Touch And Feel Very Green Vegetables, AH!',
      items: ['I Olfactory · II Optic · III Oculomotor', 'IV Trochlear · V Trigeminal · VI Abducens', 'VII Facial · VIII Vestibulocochlear · IX Glossopharyngeal', 'X Vagus · XI Accessory · XII Hypoglossal', 'Type (S/M/B): Some Say Marry Money But My Brother Says Big Brains Matter More']
    },
    {
      subject: 'Upper Limb', title: 'Brachial Plexus Structure',
      phrase: 'Remember To Drink Cold Beer',
      items: ['R — Roots (C5–T1 anterior rami)', 'T — Trunks (Superior, Middle, Inferior)', 'D — Divisions (Anterior & Posterior)', 'C — Cords (Lateral, Posterior, Medial — named by axillary artery!)', 'B — Branches (MARMU: Musculocutaneous, Axillary, Radial, Median, Ulnar)']
    },
    {
      subject: 'Upper Limb', title: 'Carpal Bones (Lateral → Medial)',
      phrase: 'She Looks Too Pretty, Try To Catch Her',
      items: ['Proximal row: Scaphoid, Lunate, Triquetrum, Pisiform', 'Distal row: Trapezium ("thumb"), Trapezoid, Capitate, Hamate', 'Clinical: Scaphoid fracture → anatomical snuffbox tenderness → AVN risk!']
    },
    {
      subject: 'Thorax', title: 'Diaphragm Openings & Levels',
      phrase: 'I 8 (IVC) 10 (Esophagus) Eggs at 12 (Aorta)',
      items: ['T8: Inferior Vena Cava + Right phrenic nerve', 'T10: Esophagus + Vagus trunks (anterior & posterior)', 'T12: Aorta + Thoracic duct + Azygos vein']
    },
    {
      subject: 'Cardiology', title: 'Tetralogy of Fallot',
      phrase: 'PROVe',
      items: ['P — Pulmonary infundibular stenosis (determines cyanosis)', 'R — Right Ventricular hypertrophy (boot-shaped heart)', 'O — Overriding aorta', 'V — Ventricular Septal Defect (VSD)']
    },
    {
      subject: 'Pharmacology', title: 'Loop Diuretic Side Effects',
      phrase: 'OH DANG!',
      items: ['O — Ototoxicity (dose-dependent, esp. with aminoglycosides)', 'H — Hypokalemia & Hypomagnesemia', 'D — Dehydration / contraction alkalosis', 'A — Allergy (sulfonamide, except ethacrynic acid)', 'N — Nephritis (interstitial) · G — Gout (hyperuricemia)']
    },
    {
      subject: 'Pharmacology', title: 'ATT (RIPE) Key Toxicities',
      phrase: 'R–I–P–E',
      items: ['Rifampicin: Red-orange body fluids, CYP450 INDUCER', 'Isoniazid: Injures neurons (peripheral neuropathy → give B6), CYP inhibitor', 'Pyrazinamide: Promotes uric acid (gout), hepatotoxic', 'Ethambutol: Eyes (optic neuritis, red-green color loss)']
    },
    {
      subject: 'Microbiology', title: 'Encapsulated Bacteria',
      phrase: 'SHiN (or Please SHiN)',
      items: ['S — Streptococcus pneumoniae', 'H — Haemophilus influenzae type B', 'N — Neisseria meningitidis', 'Also: Pseudomonas, Salmonella, Klebsiella, Group B Strep (GBS)']
    },
    {
      subject: 'Anatomy', title: 'Skull Foramina — Sphenoid',
      phrase: 'Standing Room Only → R–O–S',
      items: ['Superior orbital fissure (CN III, IV, V1, VI)', 'Foramen Rotundum (CN V2 — maxillary)', 'Foramen Ovale (CN V3 — mandibular + lesser petrosal)', 'Foramen Spinosum (Middle Meningeal Artery)']
    },
    {
      subject: 'Physiology', title: 'O2–Hb Curve Right Shift',
      phrase: 'CADET, face Right!',
      items: ['C — ↑ CO2 (hypercapnia)', 'A — ↑ Acid (↓ pH)', 'D — ↑ 2,3-BPG (altitude / hypoxia)', 'E — Exercise', 'T — ↑ Temperature (fever)']
    }
  ],

  syllabus: [
    { id: 's1', phase: '1st Yr', text: 'Upper Limb & Brachial Plexus (Nerves, Palsies, Cubital Fossa)' },
    { id: 's2', phase: '1st Yr', text: 'Thorax: Heart, Coronary Circulation, Lungs & Mediastinum' },
    { id: 's3', phase: '1st Yr', text: 'Abdomen & Pelvis: Liver, Biliary Tree, GI Tract & Kidney' },
    { id: 's4', phase: '1st Yr', text: 'Head, Neck & Neuroanatomy: Skull, Pterion, Brainstem & Circle of Willis' },
    { id: 's5', phase: '1st Yr', text: 'Physiology: Cardiac Cycle, ECG, Renal Clearance & Acid-Base' },
    { id: 's6', phase: '1st Yr', text: 'Biochemistry: Glycolysis, TCA, Vitamins & Enzyme Kinetics' },
    { id: 's7', phase: '2nd Yr', text: 'General Pathology: Cell Injury, Inflammation, Hemodynamics & Neoplasia' },
    { id: 's8', phase: '2nd Yr', text: 'Systemic Pathology: CVS, Respiratory, Renal & GI' },
    { id: 's9', phase: '2nd Yr', text: 'Pharmacology: ANS, CVS Drugs, Antimicrobials & Antidotes' },
    { id: 's10', phase: '2nd Yr', text: 'Microbiology: Gram+ / Gram– Cocci & Bacilli, Virology & Parasitology' },
    { id: 's11', phase: 'Clinical', text: 'Medicine: ACS/MI, Heart Failure, Asthma/COPD, DKA & AKI' },
    { id: 's12', phase: 'Clinical', text: 'Surgery: Acute Abdomen, Hernias, Shock, Trauma (ATLS) & Thyroid' },
    { id: 's13', phase: 'Clinical', text: 'OBG: Preeclampsia, PPH, Ectopic Pregnancy & Labor Stages' },
    { id: 's14', phase: 'Clinical', text: 'Pediatrics: Immunization Schedule, Milestones & Congenital Heart' }
  ],

  pearls: [
    { tag: 'Anatomy · Head & Neck', title: 'Pterion & Epidural Hematoma', text: 'The anterior branch of the Middle Meningeal Artery runs directly deep to the pterion (H-shaped junction of Frontal, Parietal, Temporal, and Sphenoid bones). Blunt trauma produces a biconvex lens-shaped hematoma that cannot cross suture lines.' },
    { tag: 'Cardiology · High-Yield', title: 'Single vs Dual Papillary Supply', text: 'The posteromedial papillary muscle receives blood ONLY from the PDA (branch of RCA/LCX), making it far more likely to rupture after an inferior MI than the anterolateral muscle (which has dual supply from LAD and LCX).' },
    { tag: 'Renal · Retroperitoneum', title: 'Left Varicocele Red Flag', text: 'The left testicular vein drains at a 90° angle into the left renal vein (whereas the right drains directly into IVC). Sudden onset left varicocele in an older male warrants screening for renal cell carcinoma invading the left renal vein.' },
    { tag: 'Pharmacology · Emergency', title: 'First Drug in Severe Hyperkalemia', text: 'In hyperkalemia with ECG changes (peaked T waves, wide QRS), ALWAYS give IV Calcium Gluconate first to stabilize the cardiac membrane. It acts within 1–3 minutes — then follow with insulin + dextrose to shift K+ intracellularly.' },
    { tag: 'Neuroanatomy · Brainstem', title: 'Wallenberg (Lateral Medullary) Syndrome', text: 'Occlusion of PICA spares the corticospinal tract (no weakness!) but causes dysphagia & hoarseness (nucleus ambiguus), ipsilateral Horner syndrome, vertigo, and crossed pain/temperature loss.' },
    { tag: 'Respiratory · Airway', title: 'Cricothyroid Muscle Exception', text: 'Every intrinsic muscle of the larynx is innervated by the Recurrent Laryngeal Nerve EXCEPT the cricothyroid, which is supplied by the External branch of the Superior Laryngeal Nerve ("RLN runs the show, except Cricothyroid goes External!").' }
  ],

  // Smart Offline MBBS Tutor Knowledge Entries (used when no Gemini API key is configured)
  offlineKB: [
    {
      keys: ['brachial', 'plexus', 'erb', 'klumpke', 'waiter', 'claw', 'wrist drop', 'winging', 'long thoracic'],
      title: 'Brachial Plexus (C5–T1) — Complete MBBS Breakdown',
      explain: `**Structure (Remember To Drink Cold Beer):**\n- **Roots:** C5, C6, C7, C8, T1 anterior primary rami\n- **Trunks:** Superior (C5–C6), Middle (C7), Inferior (C8–T1)\n- **Divisions:** Anterior (flexors) & Posterior (extensors)\n- **Cords:** Lateral, Posterior, Medial (named relative to 2nd part of axillary artery)\n- **Terminal Branches (MARMU):** Musculocutaneous, Axillary, Radial, Median, Ulnar\n\n**Classic Nerve Injuries:**\n- **Erb-Duchenne Palsy (C5–C6):** "Waiter's tip" — adducted, medially rotated, extended, pronated arm\n- **Klumpke Palsy (C8–T1):** Total claw hand ± Horner syndrome (if T1 sympathetics involved)\n- **Long Thoracic Nerve (C5–C7):** Winging of scapula (Serratus anterior)\n- **Radial Nerve (spiral groove):** Wrist drop\n- **Median Nerve (carpal tunnel):** Lateral 3½ digits numb, ape thumb\n- **Ulnar Nerve (wrist/Guyon):** Claw hand + positive Froment sign`,
      viva: `1. **Q:** Which roots form Erb's point and which 6 nerves meet there?\n**A:** C5 & C6 rami join to form upper trunk; meets suprascapular nerve, nerve to subclavius, and anterior/posterior divisions.\n2. **Q:** Explain the ulnar paradox.\n**A:** A distal ulnar lesion (wrist) produces a *more severe* claw deformity than a proximal lesion (elbow) because the medial FDP is spared at the wrist and pulls the DIP joints further into flexion.`,
      mnemonic: `**Remember To Drink Cold Beer** (Roots, Trunks, Divisions, Cords, Branches)\n**MARMU** for terminal branches · **SALT** = Serratus Anterior → Long Thoracic nerve.`
    },
    {
      keys: ['heart', 'coronary', 'mi', 'infarct', 'papillary', 'tetralogy', 'fallot', 'murmur', 'valve', 'tamponade', 'beck'],
      title: 'Cardiovascular Anatomy & High-Yield Pathology',
      explain: `**Coronary Blood Supply:**\n- **LAD (Left Anterior Descending):** Anterior LV wall, anterior 2/3 IV septum, apex\n- **LCX (Left Circumflex):** Lateral LV wall\n- **RCA (Right Coronary Artery):** Right atrium, RV, SA node (~60%), AV node (~80%), & **PDA** in right-dominant hearts (~85%)\n\n**Heart Valve Auscultation (APT M):**\n- **Aortic:** Right 2nd ICS (AS = crescendo-decrescendo radiating to carotids)\n- **Pulmonic:** Left 2nd ICS\n- **Tricuspid:** Left lower sternal border (TR louder on inspiration — Carvallo sign)\n- **Mitral:** Left 5th ICS, midclavicular line (MR = pansystolic radiating to axilla)\n\n**High-Yield Clinical Pearls:**\n- **Cardiac Tamponade (Beck Triad):** Hypotension, ↑ JVP, muffled heart sounds\n- **Tetralogy of Fallot (PROVe):** Pulmonary stenosis, RVH, Overriding aorta, VSD`,
      viva: `1. **Q:** Why does the posteromedial papillary muscle rupture more often than the anterolateral?\n**A:** Single blood supply from the PDA vs dual supply (LAD + LCX) to the anterolateral muscle.\n2. **Q:** Which structure passes in the moderator band of the RV?\n**A:** The right bundle branch (septomarginal trabecula).`,
      mnemonic: `**PROVe** for Tetralogy of Fallot · **A-P-T-M** ("All Physicians Take Money") for valve auscultation areas.`
    },
    {
      keys: ['pterion', 'skull', 'epidural', 'extradural', 'subdural', 'hematoma', 'mma', 'middle meningeal', 'foramen', 'sphenoid'],
      title: 'Skull Landmarks, Pterion & Intracranial Hemorrhages',
      explain: `**Pterion:** H-shaped suture junction of **4 bones**: Frontal, Parietal, Squamous Temporal, and Greater wing of Sphenoid. Thinnest part of lateral calvaria.\n\n**Epidural vs Subdural Hematoma:**\n- **Epidural (EDH):** *Anterior branch of Middle Meningeal Artery* · **Biconvex (lens)** shape · Does **NOT** cross suture lines · Classic **lucid interval**\n- **Subdural (SDH):** *Bridging cortical veins* · **Crescent** shape · **Crosses sutures** (stops at falx/tentorium) · Elderly, alcoholics, shaken baby\n\n**Sphenoid Foramina (Anterior → Posterior):**\n- **Rotundum:** CN V2 (Maxillary)\n- **Ovale:** CN V3 (Mandibular)\n- **Spinosum:** Middle Meningeal Artery`,
      viva: `1. **Q:** Why does an epidural hematoma NOT cross cranial suture lines?\n**A:** Because the periosteal layer of dura is firmly adherent to the inner table at the sutures.\n2. **Q:** What structures pass through the superior orbital fissure?\n**A:** CN III, IV, V1, VI, and superior ophthalmic vein.`,
      mnemonic: `**ROS** = Rotundum (V2), Ovale (V3), Spinosum (MMA). **FPTS** for Pterion bones (Frontal, Parietal, Temporal, Sphenoid).`
    },
    {
      keys: ['brain', 'stroke', 'wallenberg', 'pica', 'aca', 'mca', 'pca', 'thalamus', 'cerebellum', 'danish', 'cranial'],
      title: 'Neuroanatomy, Stroke Syndromes & Cerebellum',
      explain: `**Cerebral Artery Stroke Syndromes:**\n- **ACA:** Contralateral leg > arm weakness/sensory loss + urinary incontinence\n- **MCA:** Contralateral face & arm > leg weakness + aphasia (dominant) or hemineglect (non-dominant)\n- **PCA:** Contralateral homonymous hemianopia with **macular sparing**\n- **PICA (Wallenberg / Lateral Medullary):** Dysphagia, hoarseness (*nucleus ambiguus*), vertigo, ipsilateral Horner, crossed pain/temp loss\n\n**Cerebellar Signs (IPSILATERAL):**\n- **DANISH:** Dysdiadochokinesia, Ataxia, Nystagmus, Intention tremor, Slurred speech, Hypotonia\n\n**Key Diencephalon Facts:**\n- **Thalamus:** Relay for all senses *except olfaction*\n- **Pituitary adenoma:** Compresses optic chiasm → **bitemporal hemianopia**`,
      viva: `1. **Q:** Which clinical finding distinguishes PICA (Wallenberg) from AICA occlusion?\n**A:** Nucleus ambiguus (dysphagia/hoarseness) = PICA; Facial nerve palsy & deafness (CN VII/VIII) = AICA.\n2. **Q:** Which artery supplies the primary visual cortex?\n**A:** Posterior cerebral artery (calcarine branch).`,
      mnemonic: `**DANISH** for cerebellar lesions · **Oh Oh Oh To Touch And Feel Very Green Vegetables, AH!** for CN I–XII.`
    },
    {
      keys: ['kidney', 'nephron', 'renal', 'varicocele', 'hilum', 'stone', 'staghorn', 'nephrotic', 'nephritic', 'diuretic', 'furosemide'],
      title: 'Renal Anatomy, Stones & Pharmacology',
      explain: `**Renal Hilum (Anterior → Posterior):** **Vein – Artery – Pelvis (V–A–P)**\n\n**Left Renal Vein High-Yield Fact:**\nCrosses anterior to aorta & posterior to SMA (nutcracker syndrome). Receives **left gonadal, left suprarenal, and left inferior phrenic veins** → explains why varicoceles are classically left-sided.\n\n**Nephrotic vs Nephritic:**\n- **Nephrotic:** Proteinuria >3.5 g/day, hypoalbuminemia, edema, hyperlipidemia (Minimal Change, FSGS, Membranous)\n- **Nephritic:** Hematuria, RBC casts, hypertension, oliguria (PSGN, IgA nephropathy, RPGN)\n\n**Ureter Narrowings (Stone Impaction Sites):**\n1. Pelvi-ureteric junction (PUJ)\n2. Pelvic brim (crossing common iliacs)\n3. Vesicoureteric junction (UVJ — *most common*)`,
      viva: `1. **Q:** What organism causes staghorn calculi in alkaline urine?\n**A:** Urease-positive organisms — especially *Proteus mirabilis* (struvite stones).\n2. **Q:** State the side effects of loop diuretics.\n**A:** OH DANG! Ototoxicity, Hypokalemia, Dehydration, Allergy (sulfa), Nephritis, Gout.`,
      mnemonic: `**V–A–P** at renal hilum · **POSTCARDS** for renal papillary necrosis · **OH DANG!** for loop diuretics.`
    },
    {
      keys: ['liver', 'gallbladder', 'calot', 'murphy', 'charcot', 'reynolds', 'pancreas', 'appendix', 'mcburney', 'courvoisier', 'gi'],
      title: 'GI Tract, Hepatobiliary & Acute Abdomen',
      explain: `**Calot Triangle (Cholecystectomy Landmark):**\n- **Medial:** Common hepatic duct · **Lateral:** Cystic duct · **Superior:** Inferior edge of liver\n- **Contents:** **Cystic artery** (usually from right hepatic artery)\n\n**Key Clinical Triads & Signs:**\n- **Charcot Triad (Ascending Cholangitis):** Fever, Jaundice, RUQ pain\n- **Reynolds Pentad:** Charcot + Altered mental status + Hypotension\n- **Murphy Sign:** Inspiratory arrest on RUQ palpation (acute cholecystitis)\n- **Courvoisier Law:** Painless jaundice + palpable gallbladder = suspect pancreatic head cancer\n- **Acute Appendicitis:** T10 periumbilical pain → migrates to **McBurney point** (RLQ)\n\n**Diaphragm Levels:** IVC (**T8**), Esophagus (**T10**), Aorta (**T12**).`,
      viva: `1. **Q:** What forms the Pringle maneuver and what structure is clamped?\n**A:** Compressing the hepatoduodenal ligament (free edge of lesser omentum) to clamp the portal triad (portal vein, hepatic artery, CBD).\n2. **Q:** Why is the appendix prone to gangrene & perforation?\n**A:** It is supplied by the appendicular artery, an end-artery with no collateral circulation.`,
      mnemonic: `**I8 10 Eggs at 12** (IVC T8, Esophagus T10, Aorta T12) · **SHiN** for post-splenectomy vaccines.`
    },
    {
      keys: ['tb', 'tuberculosis', 'att', 'rifampicin', 'isoniazid', 'ethambutol', 'pyrazinamide', 'hyperkalemia', 'potassium', 'ecg'],
      title: 'Pharmacology & Internal Medicine Rapid Review',
      explain: `**First-Line ATT Drugs (RIPE):**\n- **Rifampicin:** Inhibits RNA polymerase · Red-orange secretions · Strong CYP450 **inducer**\n- **Isoniazid (INH):** Inhibits mycolic acid · Peripheral neuropathy (give **Pyridoxine/B6**!) · Hepatotoxic\n- **Pyrazinamide:** Hyperuricemia/gout · Hepatotoxic\n- **Ethambutol:** Inhibits arabinosyl transferase · **Optic neuritis** (red-green color loss)\n\n**Severe Hyperkalemia Management:**\n1. **IV Calcium Gluconate** (stabilizes myocardium — *first if ECG changes!*)\n2. **IV Regular Insulin + Dextrose** (shifts K+ intracellularly)\n3. Inhaled β2-agonist (albuterol) / Sodium bicarbonate (if acidemic)\n4. Remove K+: Loop diuretic, K+ binders, or hemodialysis`,
      viva: `1. **Q:** What is the sequence of ECG changes in rising serum K+?\n**A:** Peaked T waves → prolonged PR → flattened P waves → widened QRS → sine wave → VF/asystole.\n2. **Q:** Which vitamin must be co-prescribed with INH?\n**A:** Vitamin B6 (Pyridoxine) to prevent peripheral neuropathy and sideroblastic anemia.`,
      mnemonic: `**E for Eyes** (Ethambutol) · **R for Red** (Rifampicin) · **C BIG K Drop** (Calcium, Bicarb, Insulin/Glucose, Kayexalate, Dialysis).`
    },
    {
      keys: ['lung', 'trachea', 'larynx', 'carina', 'aspiration', 'diaphragm', 'phrenic', 'asthma', 'pancoast'],
      title: 'Respiratory Anatomy & Clinical Correlations',
      explain: `**Right vs Left Lung:**\n- **Right Lung:** 3 lobes (horizontal + oblique fissures). Main bronchus is **wider, shorter, more vertical** → commonest site for aspirated foreign bodies.\n- **Left Lung:** 2 lobes (oblique fissure only) + cardiac notch + lingula.\n\n**Laryngeal Innervation:**\n- All intrinsic muscles: **Recurrent Laryngeal Nerve (CN X)**\n- Exception: **Cricothyroid** → **External branch of Superior Laryngeal Nerve**\n\n**Diaphragm Nerve Supply:**\n- **Phrenic nerve (C3, C4, C5)** — irritation refers pain to C3–C5 shoulder tip (e.g., Kehr sign in splenic rupture).`,
      viva: `1. **Q:** Which rib level marks the lung inferior border vs parietal pleura in the midaxillary line?\n**A:** Lung = 8th rib · Pleura = 10th rib (2-rib rule: MCL 6/8, MAL 8/10, Scapular 10/12).\n2. **Q:** Where do you perform an emergency cricothyrotomy?\n**A:** Through the cricothyroid membrane (between thyroid and cricoid cartilages).`,
      mnemonic: `**"C3, 4, 5 keeps the diaphragm alive"** · **6/8, 8/10, 10/12** for lung vs pleural borders.`
    }
  ]
};
