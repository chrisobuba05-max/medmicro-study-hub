
/* ==========================================
   MEDMICRO - MBBS VIROLOGY LIBRARY
   Detailed notes + revision summaries
========================================== */

const virologyTopics = [

{
id: "virus-intro",
title: "1. General Properties of Viruses",

detail: `
<h2>Definition</h2>
<p>Viruses are acellular infectious agents containing a DNA or RNA genome enclosed in a protein capsid, with or without a surrounding lipid envelope. They replicate only within susceptible living cells.</p>

<h2>General characteristics</h2>
<ul>
<li>Acellular: they have no independent cellular organization.</li>
<li>Obligate intracellular replication.</li>
<li>Contain either DNA or RNA as their genome.</li>
<li>Lack ribosomes and independent energy-generating systems.</li>
<li>Depend on host cells for protein synthesis.</li>
<li>Show host and tissue tropism.</li>
<li>Can undergo genetic variation and evolution.</li>
</ul>

<h2>Living versus non-living characteristics</h2>
<p>Viruses possess genetic material and evolve through replication, but they lack independent metabolism and cannot reproduce independently of living cells. Their classification as living or non-living therefore depends on the biological criteria being considered.</p>

<h2>Host range and tropism</h2>
<p>Host range refers to the organisms a virus can infect. Tissue tropism refers to its preference for particular cells or tissues. Both are influenced by receptor availability, intracellular factors and host immunity.</p>

<h2>Viral infection outcomes</h2>
<ul>
<li>Acute infection: relatively rapid onset and resolution.</li>
<li>Persistent infection: viral material or production continues over time.</li>
<li>Latent infection: viral genome persists with periods of inactivity.</li>
<li>Chronic infection: prolonged viral replication or antigen presence.</li>
<li>Transforming infection: viral activity may contribute to cellular transformation and cancer.</li>
</ul>

<div class="info-box"><strong>Clinical relevance:</strong> Viral latency explains recurrent diseases such as herpes simplex and herpes zoster.</div>
`,

revision: `
<ul>
<li>Viruses are acellular and obligate intracellular agents.</li>
<li>Genome: DNA or RNA.</li>
<li>Capsid: protein covering.</li>
<li>Some viruses have lipid envelopes.</li>
<li>Host range and tissue tropism determine susceptibility.</li>
<li>Infections may be acute, latent, persistent or chronic.</li>
</ul>`
},

{
id: "viral-structure",
title: "2. Structure and Morphology of Viruses",

detail: `
<h2>1. Viral components</h2>

<h3>Viral genome</h3>
<p>The genome consists of DNA or RNA. It may be single-stranded or double-stranded, linear or circular, and segmented or non-segmented.</p>

<h3>Capsid</h3>
<p>The capsid is the protein shell surrounding the genome. It is composed of repeating protein subunits called capsomeres. The genome and capsid together form the nucleocapsid.</p>

<h3>Envelope</h3>
<p>The envelope is a lipid membrane acquired mainly from host-cell membranes during viral release. It contains viral glycoproteins that mediate attachment and entry.</p>

<h3>Viral enzymes</h3>
<p>Some viruses package enzymes required for early replication. Examples include reverse transcriptase in retroviruses and RNA-dependent RNA polymerase in many RNA viruses.</p>

<h2>2. Capsid symmetry</h2>
<ul>
<li>Icosahedral: approximately spherical appearance with 20 triangular faces.</li>
<li>Helical: protein subunits arranged around the genome in a spiral.</li>
<li>Complex: structures that do not fit simply into either category.</li>
</ul>

<h2>3. Enveloped versus non-enveloped viruses</h2>
<p>Enveloped viruses generally have greater sensitivity to drying, detergents, lipid solvents and environmental disruption. Non-enveloped viruses are often more environmentally resistant, although resistance varies between virus families.</p>

<h2>4. Viral size</h2>
<p>Viruses vary greatly in size. Most are smaller than bacteria and require electron microscopy or molecular techniques for detailed characterization.</p>

<div class="info-box"><strong>Clinical relevance:</strong> The envelope affects environmental survival, transmission and susceptibility to disinfectants.</div>
`,

revision: `
<ul>
<li>Genome + capsid = nucleocapsid.</li>
<li>Capsid consists of capsomeres.</li>
<li>Envelopes are lipid membranes.</li>
<li>Symmetry: helical, icosahedral or complex.</li>
<li>Enveloped viruses are generally more sensitive to detergents and drying.</li>
</ul>`
},

{
id: "classification",
title: "3. Classification of Viruses",

detail: `
<h2>Basis of viral classification</h2>
<p>Viruses are classified according to genome type, genome structure, replication strategy, capsid symmetry, envelope and evolutionary relationships.</p>

<h2>Baltimore classification</h2>
<p>The Baltimore system divides viruses into seven groups according to the nature of their genome and how they generate messenger RNA.</p>

<table>
<tr><th>Group</th><th>Genome</th><th>Examples</th></tr>
<tr><td>I</td><td>Double-stranded DNA</td><td>Herpesvirus, adenovirus</td></tr>
<tr><td>II</td><td>Single-stranded DNA</td><td>Parvovirus B19</td></tr>
<tr><td>III</td><td>Double-stranded RNA</td><td>Rotavirus</td></tr>
<tr><td>IV</td><td>Positive-sense single-stranded RNA</td><td>Poliovirus, dengue virus</td></tr>
<tr><td>V</td><td>Negative-sense single-stranded RNA</td><td>Influenza, rabies virus</td></tr>
<tr><td>VI</td><td>Single-stranded RNA with reverse transcription</td><td>HIV</td></tr>
<tr><td>VII</td><td>Double-stranded DNA with reverse transcription</td><td>Hepatitis B virus</td></tr>
</table>

<h2>Positive and negative-sense RNA</h2>
<p>Positive-sense RNA can function directly as messenger RNA. Negative-sense RNA must first be transcribed into positive-sense RNA by a viral RNA-dependent RNA polymerase.</p>

<h2>Important exceptions and principles</h2>
<ul>
<li>Most DNA viruses replicate in the nucleus, but poxviruses replicate primarily in the cytoplasm.</li>
<li>Most RNA viruses replicate in the cytoplasm, but influenza and several other families use the nucleus during replication.</li>
<li>Retroviruses use reverse transcriptase and integrate a DNA copy into the host genome.</li>
</ul>

<div class="info-box"><strong>Examination tip:</strong> Learn each Baltimore group together with its genome, replication strategy and one representative virus.</div>
`,

revision: `
<ul>
<li>Seven Baltimore groups.</li>
<li>Group I: dsDNA.</li>
<li>Group II: ssDNA.</li>
<li>Group III: dsRNA.</li>
<li>Group IV: positive-sense ssRNA.</li>
<li>Group V: negative-sense ssRNA.</li>
<li>Group VI: RNA reverse-transcribing viruses.</li>
<li>Group VII: DNA reverse-transcribing viruses.</li>
</ul>`
},

{
id: "replication",
title: "4. Viral Replication Cycle",

detail: `
<h2>Introduction</h2>
<p>Viral replication is the process by which a virus enters a susceptible host cell and produces new infectious particles.</p>

<h2>1. Attachment</h2>
<p>Viral surface proteins bind to specific host-cell receptors or attachment factors. Receptor distribution influences tissue tropism.</p>

<h2>2. Penetration</h2>
<p>Entry may occur through receptor-mediated endocytosis, membrane fusion or genome injection, depending on the virus.</p>

<h2>3. Uncoating</h2>
<p>The capsid is removed or disrupted, making the viral genome available for replication and transcription.</p>

<h2>4. Biosynthesis</h2>
<p>Viral proteins and nucleic acids are produced. DNA viruses usually use host or viral DNA-dependent RNA polymerases for transcription. RNA viruses generally require virus-encoded RNA-dependent RNA polymerases.</p>

<h2>5. Assembly and maturation</h2>
<p>New viral genomes and structural proteins are assembled. Some viruses undergo additional maturation steps before becoming infectious.</p>

<h2>6. Release</h2>
<ul>
<li>Cell lysis: common for many non-enveloped viruses.</li>
<li>Budding: commonly used by enveloped viruses.</li>
<li>Exocytosis: used by certain viruses.</li>
</ul>

<h2>One-step growth curve</h2>
<p>Experimental analysis of viral growth may show an eclipse period, latent period, rapid rise in infectious particles and a plateau. Terminology and timing depend on the experimental system.</p>

<div class="info-box"><strong>Clinical application:</strong> Antiviral drugs may inhibit attachment, entry, uncoating, genome synthesis, protein processing or release.</div>
`,

revision: `
<ol>
<li>Attachment</li>
<li>Penetration</li>
<li>Uncoating</li>
<li>Biosynthesis</li>
<li>Assembly and maturation</li>
<li>Release</li>
</ol>
`
},

{
id: "viral-genetics",
title: "5. Viral Genetics and Variation",

detail: `
<h2>Introduction</h2>
<p>Viral genetic variation contributes to evolution, changes in antigenicity, antiviral resistance and the emergence of new variants.</p>

<h2>1. Mutation</h2>
<p>A mutation is a change in the nucleotide sequence of a viral genome. RNA viruses often show relatively high mutation rates because many viral RNA polymerases have limited proofreading ability.</p>

<h2>2. Recombination</h2>
<p>Recombination involves exchange or joining of genetic material from different sources during replication.</p>

<h2>3. Reassortment</h2>
<p>Reassortment occurs when segmented viruses exchange genome segments during co-infection of a cell. Influenza A is an important example.</p>

<h2>4. Antigenic drift</h2>
<p>Antigenic drift results from gradual accumulation of mutations in viral antigen genes. It contributes to seasonal influenza variation.</p>

<h2>5. Antigenic shift</h2>
<p>Antigenic shift is a major antigenic change that can occur through reassortment of influenza A genome segments.</p>

<h2>6. Clinical significance</h2>
<ul>
<li>Changes in vaccine effectiveness.</li>
<li>Development of antiviral resistance.</li>
<li>Altered host range or transmissibility.</li>
<li>Potential emergence of new epidemic strains.</li>
</ul>
`,

revision: `
<ul>
<li>Mutation: nucleotide change.</li>
<li>Recombination: genetic material exchange.</li>
<li>Reassortment: exchange of genome segments.</li>
<li>Antigenic drift: gradual mutation-driven change.</li>
<li>Antigenic shift: major change, often by reassortment in influenza A.</li>
</ul>`
},

{
id: "pathogenesis",
title: "6. Viral Pathogenesis and Host Immunity",

detail: `
<h2>Definition</h2>
<p>Viral pathogenesis describes the processes through which viruses enter the host, replicate, spread, damage tissues and cause disease.</p>

<h2>1. Routes of entry</h2>
<ul>
<li>Respiratory tract.</li>
<li>Gastrointestinal tract.</li>
<li>Skin through breaks or vectors.</li>
<li>Genitourinary tract.</li>
<li>Placental or perinatal transmission.</li>
</ul>

<h2>2. Spread within the host</h2>
<p>Viruses may spread locally between adjacent cells, through the bloodstream (viraemia), through lymphatic pathways or along peripheral nerves.</p>

<h2>3. Mechanisms of cell injury</h2>
<ul>
<li>Direct cytopathic effects.</li>
<li>Cell lysis or apoptosis.</li>
<li>Alteration of cell function.</li>
<li>Immune-mediated tissue injury.</li>
<li>Persistent infection and cellular transformation in selected infections.</li>
</ul>

<h2>4. Innate immunity</h2>
<p>Type I interferons, natural killer cells, macrophages and pattern-recognition receptors are important components of early antiviral defence.</p>

<h2>5. Adaptive immunity</h2>
<p>Neutralizing antibodies block viral attachment or entry. Cytotoxic CD8 T lymphocytes recognize and destroy infected cells. CD4 T cells support antibody and cellular immune responses.</p>

<h2>6. Immune evasion</h2>
<p>Viruses may evade immunity through antigenic variation, inhibition of interferon pathways, latency, interference with antigen presentation or infection of immune cells.</p>

<div class="info-box"><strong>Clinical connection:</strong> Much of the tissue damage in some viral diseases is caused by the host immune response rather than direct viral destruction alone.</div>
`,

revision: `
<ul>
<li>Entry: respiratory, gastrointestinal, skin, genital or vertical routes.</li>
<li>Spread: local, blood, lymphatic or neural.</li>
<li>Innate defence: interferons and NK cells.</li>
<li>Adaptive defence: antibodies and T lymphocytes.</li>
<li>Immunopathology may contribute to tissue damage.</li>
</ul>`
},

{
id: "dna-viruses",
title: "7. Medically Important DNA Viruses",

detail: `
<h2>Overview</h2>
<p>Important human DNA virus families include Herpesviridae, Adenoviridae, Poxviridae, Papillomaviridae, Polyomaviridae, Parvoviridae and Hepadnaviridae.</p>

<h2>Herpesviridae</h2>
<p>Enveloped viruses with linear double-stranded DNA. They establish latent infection.</p>
<ul>
<li>HSV-1: commonly oral herpes and encephalitis.</li>
<li>HSV-2: commonly genital herpes and neonatal infection.</li>
<li>VZV: chickenpox and shingles.</li>
<li>EBV: infectious mononucleosis and selected malignancies.</li>
<li>CMV: congenital and opportunistic infections.</li>
<li>HHV-6: roseola infantum.</li>
<li>HHV-8: Kaposi sarcoma-associated herpesvirus.</li>
</ul>

<h2>Adenoviridae</h2>
<p>Non-enveloped double-stranded DNA viruses associated with respiratory infections, conjunctivitis and gastroenteritis.</p>

<h2>Poxviridae</h2>
<p>Large, complex, enveloped DNA viruses that replicate primarily in the cytoplasm. Variola virus caused smallpox, which was eradicated through vaccination.</p>

<h2>Papillomaviridae</h2>
<p>Non-enveloped double-stranded DNA viruses. Human papillomavirus causes warts and is associated with cervical and other anogenital and oropharyngeal cancers. High-risk types include HPV 16 and 18.</p>

<h2>Polyomaviridae</h2>
<p>BK virus may cause nephropathy in transplant recipients. JC virus can cause progressive multifocal leukoencephalopathy in immunocompromised individuals.</p>

<h2>Parvoviridae</h2>
<p>Parvovirus B19 is a small, non-enveloped, single-stranded DNA virus associated with erythema infectiosum, aplastic crises and fetal complications.</p>

<h2>Hepadnaviridae</h2>
<p>Hepatitis B virus has a partially double-stranded DNA genome and uses reverse transcription during replication.</p>
`,

revision: `
<ul>
<li>Herpesviruses: enveloped dsDNA; latency.</li>
<li>Adenovirus: respiratory disease and conjunctivitis.</li>
<li>Poxvirus: cytoplasmic replication.</li>
<li>HPV: warts and cervical cancer risk.</li>
<li>JC virus: progressive multifocal leukoencephalopathy.</li>
<li>Parvovirus B19: aplastic crisis and fetal complications.</li>
<li>HBV: DNA virus that uses reverse transcriptase.</li>
</ul>`
},

{
id: "rna-viruses",
title: "8. Medically Important RNA Viruses",

detail: `
<h2>Overview</h2>
<p>Most human RNA viruses replicate primarily in the cytoplasm, although important exceptions exist. They are grouped according to genome type and replication strategy.</p>

<h2>Orthomyxoviridae</h2>
<p>Influenza viruses are enveloped, segmented, negative-sense RNA viruses. Influenza A and B are important causes of human seasonal influenza.</p>

<h2>Paramyxoviridae</h2>
<p>Includes measles virus, mumps virus, parainfluenza viruses and respiratory syncytial virus in current family classification.</p>

<h2>Coronaviridae</h2>
<p>Enveloped positive-sense RNA viruses. Human examples include SARS-CoV-2, SARS-CoV and MERS-CoV, as well as seasonal coronaviruses.</p>

<h2>Picornaviridae</h2>
<p>Small, non-enveloped positive-sense RNA viruses. Examples include poliovirus, rhinovirus, coxsackieviruses and hepatitis A virus.</p>

<h2>Flaviviridae</h2>
<p>Includes dengue virus, Zika virus, yellow fever virus, West Nile virus and hepatitis C virus.</p>

<h2>Togaviridae and related alphaviruses</h2>
<p>Alphaviruses such as chikungunya virus can cause febrile illness and arthralgia.</p>

<h2>Rhabdoviridae</h2>
<p>Rabies virus is a bullet-shaped, enveloped, negative-sense RNA virus that causes fatal encephalitis when clinical disease develops.</p>

<h2>Reoviridae</h2>
<p>Rotavirus is a non-enveloped, segmented double-stranded RNA virus and an important cause of severe childhood gastroenteritis.</p>

<h2>Retroviridae</h2>
<p>HIV is an enveloped RNA retrovirus that uses reverse transcriptase, integrase and protease during replication.</p>
`,

revision: `
<ul>
<li>Influenza: segmented negative-sense RNA.</li>
<li>Coronavirus: positive-sense RNA.</li>
<li>Poliovirus: non-enveloped positive-sense RNA.</li>
<li>Dengue: Flaviviridae.</li>
<li>Rabies: Rhabdoviridae.</li>
<li>Rotavirus: segmented dsRNA.</li>
<li>HIV: retrovirus.</li>
</ul>`
},

{
id: "hiv",
title: "9. HIV Infection and AIDS",

detail: `
<h2>Definition and classification</h2>
<p>HIV is an enveloped RNA retrovirus belonging to the genus Lentivirus in the family Retroviridae. HIV-1 causes most infections worldwide; HIV-2 is concentrated particularly in West Africa.</p>

<h2>Structure</h2>
<ul>
<li>Envelope glycoproteins gp120 and gp41.</li>
<li>Matrix protein p17.</li>
<li>Capsid protein p24.</li>
<li>Two copies of positive-sense RNA.</li>
<li>Reverse transcriptase, integrase and protease enzymes.</li>
</ul>

<h2>Cellular receptors</h2>
<p>HIV binds to CD4 and a co-receptor, usually CCR5 or CXCR4. CD4 T lymphocytes are the principal target cells.</p>

<h2>Replication</h2>
<ol>
<li>Attachment to CD4 and co-receptor.</li>
<li>Fusion and entry.</li>
<li>Reverse transcription of RNA into DNA.</li>
<li>Integration into the host genome.</li>
<li>Transcription and translation.</li>
<li>Assembly and budding.</li>
<li>Protease-mediated maturation.</li>
</ol>

<h2>Pathogenesis</h2>
<p>Progressive loss and dysfunction of CD4 T cells cause immune deficiency. Advanced untreated disease increases susceptibility to opportunistic infections and certain malignancies.</p>

<h2>Clinical stages</h2>
<ul>
<li>Acute retroviral syndrome.</li>
<li>Chronic HIV infection, often clinically asymptomatic for a period.</li>
<li>Advanced HIV disease, which may include AIDS.</li>
</ul>

<h2>Opportunistic infections</h2>
<ul>
<li>Pneumocystis jirovecii pneumonia.</li>
<li>Tuberculosis.</li>
<li>Cryptococcal meningitis.</li>
<li>Cerebral toxoplasmosis.</li>
<li>Oesophageal candidiasis.</li>
<li>CMV end-organ disease.</li>
</ul>

<h2>Diagnosis</h2>
<p>Modern diagnostic algorithms generally begin with an HIV antigen/antibody test, followed by appropriate differentiation testing and nucleic acid testing when indicated. Testing algorithms should follow national guidelines.</p>

<h2>Monitoring</h2>
<ul>
<li>CD4 count assesses immune status.</li>
<li>HIV viral load measures viral replication and treatment response.</li>
<li>Resistance testing may guide treatment in selected circumstances.</li>
</ul>

<h2>Treatment</h2>
<p>Combination antiretroviral therapy is recommended for people diagnosed with HIV. Regimens commonly include an integrase inhibitor and two nucleoside/nucleotide reverse transcriptase inhibitors, selected according to current guidelines and individual circumstances.</p>

<div class="info-box"><strong>Clinical principle:</strong> Effective ART can suppress HIV to undetectable levels, restore immune function and prevent sexual transmission when viral suppression is sustained (U=U).</div>
`,

revision: `
<ul>
<li>HIV is a Lentivirus and retrovirus.</li>
<li>gp120 binds CD4 and co-receptors.</li>
<li>gp41 mediates fusion.</li>
<li>p24 is a capsid protein and diagnostic antigen.</li>
<li>Enzymes: reverse transcriptase, integrase and protease.</li>
<li>CD4 count measures immune status.</li>
<li>Viral load monitors treatment response.</li>
<li>ART is lifelong treatment.</li>
</ul>`
},

{
id: "hepatitis",
title: "10. Viral Hepatitis",

detail: `
<h2>Introduction</h2>
<p>Viral hepatitis refers to liver inflammation caused by hepatotropic viruses, principally HAV, HBV, HCV, HDV and HEV.</p>

<h2>Hepatitis A</h2>
<p>HAV is a non-enveloped positive-sense RNA virus transmitted mainly through the faecal-oral route. It usually causes acute self-limiting hepatitis and does not cause chronic infection.</p>

<h2>Hepatitis B</h2>
<p>HBV is an enveloped DNA virus that uses reverse transcription. Transmission occurs through infected blood, sexual exposure and perinatal exposure. Chronic infection may cause cirrhosis and hepatocellular carcinoma.</p>

<h3>Important HBV markers</h3>
<ul>
<li>HBsAg: current infection marker.</li>
<li>Anti-HBs: immunity following vaccination or recovery.</li>
<li>Anti-HBc IgM: suggests recent acute infection.</li>
<li>Anti-HBc IgG or total: indicates previous or current natural infection.</li>
<li>HBeAg: commonly associated with active viral replication and higher infectivity.</li>
<li>HBV DNA: measures viral replication.</li>
</ul>

<h2>Hepatitis C</h2>
<p>HCV is an enveloped positive-sense RNA virus in Flaviviridae. It is transmitted mainly through blood exposure and frequently becomes chronic. Direct-acting antiviral medicines can cure most infections.</p>

<h2>Hepatitis D</h2>
<p>HDV is a defective RNA virus requiring HBV surface antigen to complete its life cycle. It occurs as co-infection or superinfection in people with HBV.</p>

<h2>Hepatitis E</h2>
<p>HEV is generally transmitted faecal-orally, often through contaminated water. It is usually acute, but chronic infection can occur in immunosuppressed people. Severe disease can occur during pregnancy, particularly with some genotypes.</p>

<h2>Prevention</h2>
<ul>
<li>HAV vaccination.</li>
<li>HBV vaccination, which also prevents HDV infection.</li>
<li>Safe blood screening and injection practices.</li>
<li>Safe sexual practices.</li>
<li>Clean water and adequate sanitation.</li>
</ul>

<div class="info-box"><strong>Important:</strong> Hepatitis B vaccination is also the most effective way to prevent hepatitis D.</div>
`,

revision: `
<ul>
<li>HAV: faecal-oral; no chronic infection.</li>
<li>HBV: partially dsDNA; reverse transcription.</li>
<li>HCV: RNA virus; frequently chronic; curable with direct-acting antivirals.</li>
<li>HDV: requires HBV.</li>
<li>HEV: faecal-oral; important severe disease risk in pregnancy.</li>
<li>HBsAg: current HBV infection marker.</li>
<li>Anti-HBs: immunity marker.</li>
</ul>`
},

{
id: "respiratory",
title: "11. Respiratory Viral Infections",

detail: `
<h2>Introduction</h2>
<p>Respiratory viruses infect the upper or lower respiratory tract and range from mild upper respiratory infections to severe pneumonia.</p>

<h2>Influenza virus</h2>
<p>Influenza A and B are enveloped, segmented, negative-sense RNA viruses. Surface glycoproteins include haemagglutinin and neuraminidase.</p>
<ul>
<li>Haemagglutinin mediates attachment and entry.</li>
<li>Neuraminidase facilitates release of newly formed virions.</li>
<li>Antigenic drift contributes to seasonal epidemics.</li>
<li>Antigenic shift can generate novel influenza A subtypes.</li>
</ul>

<h2>Respiratory syncytial virus</h2>
<p>RSV is an important cause of bronchiolitis and pneumonia in infants and can cause severe disease in older adults and immunocompromised people.</p>

<h2>Parainfluenza viruses</h2>
<p>Associated with croup, bronchiolitis and pneumonia, particularly in children.</p>

<h2>Adenoviruses</h2>
<p>Can cause pharyngitis, conjunctivitis and respiratory illness. Some infections occur in outbreaks in crowded settings.</p>

<h2>Coronaviruses</h2>
<p>Human coronaviruses cause respiratory disease ranging from common colds to severe infections. SARS-CoV-2 causes COVID-19.</p>

<h2>Diagnosis</h2>
<ul>
<li>Nasopharyngeal or other appropriate respiratory specimens.</li>
<li>Antigen detection in selected settings.</li>
<li>Nucleic acid amplification tests, including PCR.</li>
<li>Imaging and clinical assessment for severe lower respiratory disease.</li>
</ul>

<h2>Prevention</h2>
<p>Vaccination where available, hand hygiene, respiratory etiquette, ventilation and infection prevention practices reduce transmission.</p>
`,

revision: `
<ul>
<li>Influenza: segmented negative-sense RNA.</li>
<li>HA: attachment and entry.</li>
<li>NA: release of new virions.</li>
<li>RSV: bronchiolitis in infants.</li>
<li>Parainfluenza: croup.</li>
<li>Adenovirus: pharyngitis and conjunctivitis.</li>
<li>SARS-CoV-2: COVID-19.</li>
</ul>`
},

{
id: "herpes",
title: "12. Human Herpesviruses",

detail: `
<h2>General characteristics</h2>
<p>Herpesviruses are enveloped viruses with linear double-stranded DNA genomes. They establish lifelong latency in the host.</p>

<h2>HSV-1 and HSV-2</h2>
<p>HSV-1 commonly causes oral herpes and can cause encephalitis. HSV-2 commonly causes genital herpes, although either type can infect oral or genital sites.</p>

<h2>Varicella-zoster virus</h2>
<p>Primary infection causes varicella (chickenpox). Reactivation from sensory ganglia causes herpes zoster (shingles).</p>

<h2>Epstein-Barr virus</h2>
<p>EBV infects B lymphocytes and epithelial cells. It causes infectious mononucleosis and is associated with Burkitt lymphoma, some Hodgkin lymphomas and nasopharyngeal carcinoma.</p>

<h2>Cytomegalovirus</h2>
<p>CMV causes congenital infection and opportunistic disease, particularly in transplant recipients and people with advanced immunosuppression.</p>

<h2>HHV-6 and HHV-7</h2>
<p>Associated with roseola infantum, classically characterized by fever followed by a rash.</p>

<h2>HHV-8</h2>
<p>Associated with Kaposi sarcoma, especially in immunocompromised individuals.</p>

<h2>Diagnosis and treatment</h2>
<p>PCR, antigen testing, serology and histopathology are selected according to the clinical setting. Acyclovir and related drugs are active against selected herpesviruses; CMV usually requires drugs such as ganciclovir or valganciclovir depending on the situation.</p>
`,

revision: `
<ul>
<li>Herpesviruses are enveloped dsDNA viruses.</li>
<li>HSV-1: commonly oral lesions and encephalitis.</li>
<li>HSV-2: commonly genital herpes.</li>
<li>VZV: chickenpox and shingles.</li>
<li>EBV: infectious mononucleosis.</li>
<li>CMV: congenital and opportunistic disease.</li>
<li>HHV-8: Kaposi sarcoma.</li>
</ul>`
},

{
id: "arboviruses",
title: "13. Arboviruses and Viral Haemorrhagic Fevers",

detail: `
<h2>Definition</h2>
<p>Arboviruses are viruses transmitted by arthropods such as mosquitoes and ticks. The term describes an ecological transmission pattern rather than a single taxonomic family.</p>

<h2>Dengue</h2>
<p>Dengue virus is a Flavivirus transmitted mainly by Aedes mosquitoes. Clinical disease ranges from asymptomatic infection to severe dengue with plasma leakage, shock or severe bleeding.</p>

<h2>Yellow fever</h2>
<p>Yellow fever virus is a Flavivirus transmitted by mosquitoes. Severe disease can cause jaundice, haemorrhage and multi-organ dysfunction. A highly effective live attenuated vaccine is available.</p>

<h2>Zika</h2>
<p>Zika virus is transmitted mainly by Aedes mosquitoes and can also be sexually transmitted or transmitted vertically. Congenital infection can cause serious fetal abnormalities.</p>

<h2>Chikungunya</h2>
<p>Chikungunya virus is an alphavirus transmitted by Aedes mosquitoes. Prominent features include fever and severe polyarthralgia, which may persist.</p>

<h2>West Nile virus</h2>
<p>West Nile virus is mainly maintained in a bird-mosquito cycle. Humans can develop febrile illness, meningitis or encephalitis.</p>

<h2>Viral haemorrhagic fevers</h2>
<p>Important examples include Ebola virus disease, Marburg virus disease, Lassa fever and severe yellow fever. Transmission routes vary by virus and may include animal exposure and contact with infectious body fluids.</p>

<h2>Diagnosis and control</h2>
<ul>
<li>RT-PCR or other nucleic acid testing during appropriate stages.</li>
<li>Serology when appropriate to the illness stage.</li>
<li>Vector control and personal protection against bites.</li>
<li>Strict infection prevention for suspected high-consequence infections.</li>
</ul>

<div class="info-box"><strong>Clinical warning:</strong> Suspected viral haemorrhagic fever requires urgent notification and management under national infection prevention and public health protocols.</div>
`,

revision: `
<ul>
<li>Dengue: Flavivirus; Aedes mosquitoes.</li>
<li>Yellow fever: Flavivirus; vaccine available.</li>
<li>Zika: congenital abnormalities and sexual transmission.</li>
<li>Chikungunya: prominent joint pain.</li>
<li>West Nile: neuroinvasive disease.</li>
<li>Ebola and Marburg: high-consequence viral haemorrhagic diseases.</li>
</ul>`
},

{
id: "rabies",
title: "14. Rabies and Viral Neurological Infections",

detail: `
<h2>Rabies virus</h2>
<p>Rabies virus belongs to the genus Lyssavirus in the family Rhabdoviridae. It is an enveloped, bullet-shaped, negative-sense single-stranded RNA virus.</p>

<h2>Transmission</h2>
<p>Transmission commonly occurs through saliva introduced by the bite of an infected mammal. Dogs are an important source of human rabies in many parts of Africa and Asia.</p>

<h2>Pathogenesis</h2>
<p>Virus may replicate locally before entering peripheral nerves and travelling towards the central nervous system. It causes progressive encephalitis.</p>

<h2>Clinical features</h2>
<ul>
<li>Fever and pain or abnormal sensations around the exposure site.</li>
<li>Anxiety, agitation or altered behaviour.</li>
<li>Hydrophobia in the encephalitic form.</li>
<li>Aerophobia and autonomic dysfunction.</li>
<li>Progressive neurological deterioration.</li>
</ul>

<h2>Diagnosis</h2>
<p>Diagnosis may involve molecular testing, antigen detection and specialized examination of appropriate specimens. Testing should be coordinated with reference laboratories and public health authorities.</p>

<h2>Post-exposure prophylaxis</h2>
<p>Following a potentially rabid animal exposure, urgent wound washing and assessment are essential. Depending on exposure category and prior vaccination, management may include rabies vaccine and rabies immunoglobulin or an approved monoclonal antibody product.</p>

<h2>Poliovirus</h2>
<p>Poliovirus is a non-enveloped positive-sense RNA enterovirus transmitted mainly through the faecal-oral route. It can invade the central nervous system and destroy anterior horn cells, causing acute flaccid paralysis.</p>

<h2>Other viral neurological infections</h2>
<p>Enteroviruses, HSV, VZV, arboviruses and several other viruses can cause meningitis or encephalitis. Investigation depends on clinical presentation and local epidemiology.</p>

<div class="info-box"><strong>Critical clinical point:</strong> Do not wait for symptoms after a significant possible rabies exposure before arranging post-exposure assessment.</div>
`,

revision: `
<ul>
<li>Rabies: Lyssavirus, Rhabdoviridae.</li>
<li>Enveloped, bullet-shaped, negative-sense RNA virus.</li>
<li>Spread through infected saliva, commonly via bites.</li>
<li>Neurotropic infection causes encephalitis.</li>
<li>Immediate wound care and appropriate PEP are essential.</li>
<li>Poliovirus can cause acute flaccid paralysis.</li>
</ul>`
},

{
id: "diagnosis",
title: "15. Laboratory Diagnosis of Viral Infections",

detail: `
<h2>Introduction</h2>
<p>Viral diagnosis combines clinical assessment, specimen selection, antigen detection, molecular testing, serology and, in selected settings, virus isolation.</p>

<h2>1. Specimen collection</h2>
<p>Specimens must be selected according to the suspected infection and stage of illness.</p>
<ul>
<li>Respiratory swabs or aspirates for respiratory viruses.</li>
<li>Blood or plasma for selected systemic infections.</li>
<li>CSF for suspected viral meningitis or encephalitis.</li>
<li>Lesion swabs or vesicle fluid for selected skin infections.</li>
<li>Stool for enteric viruses.</li>
</ul>

<h2>2. Molecular methods</h2>
<p>PCR and real-time PCR detect viral nucleic acids. Reverse transcription PCR is used for RNA viruses. Molecular tests can offer high sensitivity and specificity when properly validated.</p>

<h2>3. Antigen detection</h2>
<p>Antigen assays detect viral proteins. They may provide rapid results, although sensitivity varies with the virus, specimen and illness stage.</p>

<h2>4. Serology</h2>
<ul>
<li>IgM may indicate recent infection, but cross-reactivity and persistence can complicate interpretation.</li>
<li>IgG may indicate past infection, vaccination or evolving immune response.</li>
<li>Seroconversion or a significant rise in antibody titre can support recent infection.</li>
</ul>

<h2>5. Virus isolation</h2>
<p>Cell culture can be used for selected viruses, but it is slower and requires specialized facilities. Not all viruses can be cultured using routine methods.</p>

<h2>6. Electron microscopy</h2>
<p>Electron microscopy can visualize viral particles but is not a routine first-line diagnostic test for most viral infections.</p>

<h2>Quality and biosafety</h2>
<p>Correct labelling, transport conditions, specimen integrity, validated methods and appropriate biosafety procedures are essential.</p>
`,

revision: `
<ul>
<li>PCR detects viral nucleic acid.</li>
<li>RT-PCR detects RNA viruses after reverse transcription.</li>
<li>Antigen assays detect viral proteins.</li>
<li>IgM can support recent infection.</li>
<li>IgG may reflect past infection or vaccination.</li>
<li>Specimen choice depends on infection and illness stage.</li>
</ul>`
},

{
id: "antivirals",
title: "16. Antiviral Drugs and Vaccines",

detail: `
<h2>Antiviral drug principles</h2>
<p>Antiviral drugs target specific stages of viral replication. Drug selection depends on virus type, clinical severity, resistance patterns, patient factors and current treatment guidelines.</p>

<h2>1. Reverse transcriptase inhibitors</h2>
<p>Nucleoside/nucleotide reverse transcriptase inhibitors and non-nucleoside reverse transcriptase inhibitors inhibit HIV reverse transcriptase through different mechanisms.</p>

<h2>2. Integrase inhibitors</h2>
<p>Integrase strand transfer inhibitors prevent integration of viral DNA into host DNA. They are important components of modern HIV treatment.</p>

<h2>3. Protease inhibitors</h2>
<p>HIV protease inhibitors prevent correct cleavage of viral polyproteins, resulting in immature, non-infectious particles.</p>

<h2>4. Anti-herpesvirus drugs</h2>
<p>Acyclovir and related nucleoside analogues inhibit herpesvirus DNA replication. Ganciclovir is used for selected CMV infections.</p>

<h2>5. Anti-influenza drugs</h2>
<p>Neuraminidase inhibitors such as oseltamivir inhibit release of influenza virions. Other drug classes act at different viral targets.</p>

<h2>6. Hepatitis C treatment</h2>
<p>Direct-acting antivirals target HCV proteins such as NS3/4A protease, NS5A and NS5B polymerase. Modern combinations achieve high cure rates.</p>

<h2>Vaccines</h2>
<p>Vaccines stimulate protective immune responses and may be live attenuated, inactivated, subunit, recombinant, viral-vector or nucleic-acid based.</p>

<h2>Vaccine examples</h2>
<ul>
<li>Hepatitis B vaccine: recombinant subunit vaccine.</li>
<li>Influenza vaccines: formulations vary by product and season.</li>
<li>Rabies vaccines: inactivated vaccines.</li>
<li>HPV vaccines: virus-like particle vaccines.</li>
<li>Polio vaccines: inactivated and oral live attenuated forms.</li>
<li>Measles vaccine: live attenuated vaccine, usually given in combination.</li>
</ul>

<h2>Prevention and control</h2>
<p>Vaccination, infection prevention, safe sexual practices, safe blood handling, vector control and public health surveillance all contribute to viral disease prevention.</p>

<div class="info-box"><strong>Important:</strong> Vaccine schedules and antiviral treatment regimens must be checked against current national and international guidelines.</div>
`,

revision: `
<ul>
<li>NRTIs and NNRTIs inhibit reverse transcriptase.</li>
<li>Integrase inhibitors block integration.</li>
<li>Protease inhibitors prevent viral maturation.</li>
<li>Acyclovir: selected herpesvirus infections.</li>
<li>Ganciclovir: selected CMV infections.</li>
<li>Oseltamivir: influenza neuraminidase inhibitor.</li>
<li>Direct-acting antivirals can cure HCV.</li>
<li>HBV, HPV, influenza and rabies vaccines are important preventive tools.</li>
</ul>`
},

{
    id: "herpes-simplex",
    title: "17. Herpes Simplex Virus (HSV-1 and HSV-2)",

    detail: `
    <h2>1. Introduction</h2>
    <p>Herpes simplex viruses are enveloped, double-stranded DNA viruses belonging to the family Herpesviridae and subfamily Alphaherpesvirinae. They cause lifelong infections characterised by latency and possible reactivation.</p>

    <h2>2. Classification</h2>
    <ul>
        <li>HSV-1: traditionally associated with orolabial herpes, although it can also cause genital herpes.</li>
        <li>HSV-2: traditionally associated with genital herpes, although it can also cause oral infection.</li>
        <li>Both viruses can cause mucocutaneous, ocular, neurological and neonatal disease.</li>
    </ul>

    <h2>3. Structure and properties</h2>
    <ul>
        <li>Family: Herpesviridae.</li>
        <li>Subfamily: Alphaherpesvirinae.</li>
        <li>Genome: linear, double-stranded DNA.</li>
        <li>Symmetry: icosahedral capsid.</li>
        <li>Envelope: present, containing viral glycoproteins.</li>
        <li>Replication: occurs in the nucleus.</li>
        <li>Characteristic property: establishes latency in sensory nerve ganglia.</li>
    </ul>

    <h2>4. Transmission</h2>
    <ul>
        <li>Direct contact with infected oral or genital secretions.</li>
        <li>Contact with active mucocutaneous lesions.</li>
        <li>Asymptomatic viral shedding can transmit infection.</li>
        <li>HSV may be transmitted from mother to infant during childbirth.</li>
    </ul>

    <h2>5. Pathogenesis</h2>
    <ol>
        <li>The virus enters through mucosal surfaces or damaged skin.</li>
        <li>It infects epithelial cells and replicates locally.</li>
        <li>New viral particles infect nearby cells and sensory nerve endings.</li>
        <li>The virus travels along sensory nerves to regional ganglia.</li>
        <li>It establishes latency in neuronal cells.</li>
        <li>Reactivation allows the virus to travel back to peripheral tissues, causing recurrent lesions or asymptomatic shedding.</li>
    </ol>

    <h2>6. Clinical manifestations</h2>

    <h3>A. Orolabial herpes</h3>
    <ul>
        <li>Usually associated with HSV-1.</li>
        <li>Grouped painful vesicles around the lips.</li>
        <li>May be preceded by tingling, burning or itching.</li>
        <li>Primary infection may cause gingivostomatitis.</li>
    </ul>

    <h3>B. Genital herpes</h3>
    <ul>
        <li>Can be caused by HSV-1 or HSV-2.</li>
        <li>Painful genital or perianal vesicles and ulcers.</li>
        <li>May be associated with fever, malaise and tender lymph nodes during primary infection.</li>
        <li>Recurrent episodes are common, particularly with HSV-2.</li>
    </ul>

    <h3>C. Herpetic keratitis</h3>
    <p>HSV can infect the cornea and cause keratitis. A characteristic dendritic ulcer may be seen on fluorescein examination. Eye involvement requires prompt specialist assessment because vision may be threatened.</p>

    <h3>D. Herpes simplex encephalitis</h3>
    <ul>
        <li>Most commonly associated with HSV-1.</li>
        <li>Frequently involves the temporal lobes.</li>
        <li>Features include fever, headache, altered behaviour, confusion and seizures.</li>
        <li>CSF PCR is an important diagnostic test.</li>
        <li>Suspected disease requires urgent intravenous acyclovir.</li>
    </ul>

    <h3>E. Neonatal herpes</h3>
    <p>Neonatal HSV is commonly acquired during childbirth through exposure to infected genital secretions. Disease may involve the skin, eyes and mouth, the central nervous system, or multiple organs. It can be severe and requires urgent evaluation and intravenous antiviral treatment.</p>

    <h2>7. Laboratory diagnosis</h2>
    <ul>
        <li>PCR or another validated nucleic acid amplification test from lesion material is preferred for confirming mucocutaneous HSV infection.</li>
        <li>CSF HSV PCR is used in suspected herpes simplex encephalitis.</li>
        <li>Viral culture may be used, although sensitivity decreases as lesions heal.</li>
        <li>Type-specific serology can help answer selected questions about previous HSV-1 or HSV-2 infection.</li>
        <li>Tzanck smear may show multinucleated giant cells, but it cannot reliably distinguish HSV from VZV and is not a preferred confirmatory test.</li>
    </ul>

    <h2>8. Treatment</h2>
    <ul>
        <li>Acyclovir, valacyclovir and famciclovir are commonly used antiviral drugs.</li>
        <li>Early treatment can reduce the duration and severity of episodes.</li>
        <li>Suppressive antiviral therapy may reduce frequent recurrences and transmission risk.</li>
        <li>Suspected encephalitis and neonatal herpes require urgent specialist management and intravenous acyclovir.</li>
        <li>Antiviral treatment does not eliminate latent virus from sensory ganglia.</li>
    </ul>

    <h2>9. Prevention</h2>
    <ul>
        <li>Avoid direct contact with active lesions.</li>
        <li>Use barrier protection to reduce, but not eliminate, genital transmission risk.</li>
        <li>Inform sexual partners about known genital HSV infection.</li>
        <li>Suppressive antivirals may reduce transmission risk in selected patients.</li>
        <li>Pregnant patients with genital herpes require appropriate antenatal assessment and delivery planning.</li>
    </ul>

    <h2>10. Important complications</h2>
    <ul>
        <li>Encephalitis.</li>
        <li>Keratitis and possible visual impairment.</li>
        <li>Neonatal disseminated infection.</li>
        <li>Disseminated infection in immunocompromised individuals.</li>
        <li>Recurrent mucocutaneous disease.</li>
    </ul>

    <div class="info-box">
        <strong>Clinical pearl:</strong> HSV-1 is classically associated with temporal lobe encephalitis. HSV establishes latency in sensory ganglia and may reactivate later.
    </div>
    `,

    revision: `
    <h2>HSV: High-yield revision</h2>
    <ul>
        <li>Family: Herpesviridae.</li>
        <li>Subfamily: Alphaherpesvirinae.</li>
        <li>Genome: enveloped, linear, double-stranded DNA.</li>
        <li>HSV-1: classically orolabial herpes.</li>
        <li>HSV-2: classically genital herpes.</li>
        <li>Both types can cause oral and genital disease.</li>
        <li>Latency: sensory nerve ganglia.</li>
        <li>HSV-1: important cause of sporadic encephalitis involving temporal lobes.</li>
        <li>Diagnosis: PCR or validated nucleic acid testing.</li>
        <li>Encephalitis treatment: urgent intravenous acyclovir.</li>
        <li>Common antivirals: acyclovir, valacyclovir and famciclovir.</li>
        <li>No currently licensed vaccine for routine HSV prevention.</li>
    </ul>

    <h2>Exam memory points</h2>
    <ul>
        <li>Cold sores: commonly HSV-1.</li>
        <li>Genital herpes: HSV-1 or HSV-2.</li>
        <li>Temporal lobe encephalitis: think HSV-1.</li>
        <li>Dendritic corneal ulcer: think HSV keratitis.</li>
        <li>Latency: sensory ganglia.</li>
    </ul>
    `
},

{
    id: "varicella-zoster",
    title: "18. Varicella-Zoster Virus (VZV)",

    detail: `
    <h2>1. Introduction</h2>
    <p>Varicella-zoster virus (VZV), also known as human herpesvirus 3 (HHV-3), is an enveloped, double-stranded DNA virus belonging to the family Herpesviridae and subfamily Alphaherpesvirinae.</p>

    <p>VZV causes two major clinical conditions:</p>
    <ul>
        <li><strong>Varicella (chickenpox):</strong> Primary infection, usually characterised by a generalised itchy vesicular rash.</li>
        <li><strong>Herpes zoster (shingles):</strong> Reactivation of latent virus, typically producing a painful unilateral dermatomal rash.</li>
    </ul>

    <h2>2. Classification</h2>
    <ul>
        <li>Family: Herpesviridae.</li>
        <li>Subfamily: Alphaherpesvirinae.</li>
        <li>Virus: Varicella-zoster virus.</li>
        <li>Human herpesvirus designation: HHV-3.</li>
        <li>Genome: Linear double-stranded DNA.</li>
        <li>Envelope: Present.</li>
        <li>Replication: Mainly in the nucleus of infected cells.</li>
    </ul>

    <h2>3. Structure and properties</h2>
    <ul>
        <li>Enveloped virus with an icosahedral capsid.</li>
        <li>Contains a linear double-stranded DNA genome.</li>
        <li>Possesses viral glycoproteins involved in attachment and entry.</li>
        <li>Establishes lifelong latency in sensory ganglia.</li>
        <li>Relatively fragile outside the human host because it is an enveloped virus.</li>
    </ul>

    <h2>4. Epidemiology and transmission</h2>

    <h3>Transmission routes</h3>
    <ul>
        <li>Respiratory transmission through infectious aerosols or respiratory particles.</li>
        <li>Direct contact with fluid from skin vesicles.</li>
        <li>Transmission from a pregnant woman to the fetus or newborn can occur in specific circumstances.</li>
    </ul>

    <h3>Infectious period</h3>
    <p>A person with varicella is generally infectious from approximately 1–2 days before the rash appears until all lesions have crusted. In vaccinated individuals who develop lesions that do not crust, the person is generally considered infectious until no new lesions have appeared for 24 hours.</p>

    <h3>Risk groups</h3>
    <ul>
        <li>People without previous immunity or vaccination.</li>
        <li>Immunocompromised individuals.</li>
        <li>Pregnant women without immunity.</li>
        <li>Newborns exposed around the time of maternal delivery.</li>
        <li>Older adults, particularly for herpes zoster.</li>
    </ul>

    <h2>5. Pathogenesis</h2>

    <h3>A. Primary infection: Varicella</h3>
    <ol>
        <li>VZV enters the body mainly through the respiratory tract or conjunctival mucosa.</li>
        <li>Initial replication occurs in susceptible tissues, including respiratory and lymphoid cells.</li>
        <li>Primary viraemia allows viral dissemination.</li>
        <li>Further replication occurs in lymphoid tissues.</li>
        <li>Secondary viraemia spreads virus to the skin and other organs.</li>
        <li>Infection of epidermal cells produces the characteristic vesicular rash.</li>
        <li>After primary infection resolves, the virus establishes latency in sensory ganglia.</li>
    </ol>

    <h3>B. Latency</h3>
    <p>Following primary infection, VZV remains dormant in sensory nerve ganglia, including dorsal root and cranial nerve ganglia. The viral genome persists in neuronal cells without continuous production of infectious virus.</p>

    <h3>C. Reactivation: Herpes zoster</h3>
    <ol>
        <li>Cell-mediated immunity against VZV declines, particularly with increasing age or immunosuppression.</li>
        <li>Latent virus becomes reactivated within a sensory ganglion.</li>
        <li>Virus travels along the sensory nerve towards the skin.</li>
        <li>Inflammation and viral replication produce a painful vesicular eruption in the affected dermatome.</li>
    </ol>

    <h2>6. Clinical manifestations</h2>

    <h3>A. Varicella (chickenpox)</h3>
    <p>The incubation period is usually 10–21 days, commonly around 14–16 days.</p>

    <h4>Clinical features</h4>
    <ul>
        <li>Fever and malaise, sometimes preceding the rash.</li>
        <li>Generalised, intensely itchy rash.</li>
        <li>Lesions typically begin on the trunk, face or scalp and spread to the limbs.</li>
        <li>Lesions occur in successive crops.</li>
        <li>Different stages of lesions may be visible simultaneously.</li>
        <li>Oral and other mucosal lesions may occur.</li>
    </ul>

    <h4>Evolution of skin lesions</h4>
    <ol>
        <li>Macule: flat area of erythema.</li>
        <li>Papule: raised solid lesion.</li>
        <li>Vesicle: fluid-filled blister, classically described as a dew drop on a rose petal.</li>
        <li>Pustule: lesion may become cloudy.</li>
        <li>Crust: lesion dries and forms a scab.</li>
    </ol>

    <p><strong>Characteristic finding:</strong> Lesions in different stages of development are present at the same time, a feature known as a pleomorphic rash.</p>

    <h3>B. Herpes zoster (shingles)</h3>
    <ul>
        <li>Often begins with localised pain, burning, tingling or altered sensation.</li>
        <li>Followed by grouped vesicles on an erythematous base.</li>
        <li>Rash usually follows one or more adjacent dermatomes.</li>
        <li>Typically unilateral and does not cross the midline.</li>
        <li>Thoracic dermatomes are commonly involved.</li>
        <li>May be accompanied by fever, headache and malaise.</li>
    </ul>

    <h3>C. Important forms of herpes zoster</h3>

    <h4>Herpes zoster ophthalmicus</h4>
    <p>Involvement of the ophthalmic division of the trigeminal nerve (V1). It can cause keratitis, uveitis and other ocular complications. Vesicles on the tip or side of the nose (Hutchinson sign) suggest nasociliary involvement and increased risk of eye disease. Urgent ophthalmic assessment is important.</p>

    <h4>Ramsay Hunt syndrome</h4>
    <p>Reactivation involving the geniculate ganglion of the facial nerve. It may present with:</p>
    <ul>
        <li>Ear pain.</li>
        <li>Vesicles around the ear or in the external auditory canal.</li>
        <li>Peripheral facial nerve palsy.</li>
        <li>Possible hearing loss, tinnitus or vertigo.</li>
    </ul>

    <h2>7. Complications</h2>

    <h3>Complications of varicella</h3>
    <ul>
        <li>Secondary bacterial skin infection, commonly involving Staphylococcus aureus or Streptococcus pyogenes.</li>
        <li>Varicella pneumonia, especially in adults and certain high-risk patients.</li>
        <li>Acute cerebellar ataxia.</li>
        <li>Encephalitis.</li>
        <li>Hepatitis.</li>
        <li>Thrombocytopenia.</li>
        <li>Severe disseminated disease in immunocompromised individuals.</li>
    </ul>

    <h3>Complications of herpes zoster</h3>
    <ul>
        <li><strong>Postherpetic neuralgia:</strong> Persistent neuropathic pain after the rash has healed.</li>
        <li>Ocular disease, including keratitis and uveitis.</li>
        <li>Facial nerve palsy.</li>
        <li>Neurological complications, including meningitis, encephalitis and myelitis.</li>
        <li>Disseminated zoster, especially in immunocompromised individuals.</li>
    </ul>

    <h2>8. VZV infection in pregnancy and newborns</h2>

    <h3>Congenital varicella syndrome</h3>
    <p>Maternal varicella infection during early pregnancy can rarely cause congenital varicella syndrome.</p>
    <p>Possible features include:</p>
    <ul>
        <li>Cutaneous scarring in a dermatomal distribution.</li>
        <li>Hypoplasia of limbs.</li>
        <li>Eye abnormalities.</li>
        <li>Neurological abnormalities.</li>
        <li>Growth restriction.</li>
    </ul>

    <h3>Neonatal varicella</h3>
    <p>Severe neonatal varicella can occur when maternal infection develops close to delivery, particularly when the newborn is exposed around the period of delivery before adequate maternal antibody protection is available.</p>

    <p><strong>Clinical importance:</strong> Varicella during pregnancy and suspected neonatal infection require prompt specialist assessment.</p>

    <h2>9. Laboratory diagnosis</h2>

    <h3>A. Clinical diagnosis</h3>
    <p>Typical chickenpox or shingles can often be recognised clinically. Laboratory confirmation is useful in atypical presentations, severe disease, immunocompromised patients and suspected complications.</p>

    <h3>B. PCR</h3>
    <ul>
        <li>PCR for VZV DNA is the preferred confirmatory test in many clinical settings.</li>
        <li>Vesicle fluid, cells from the lesion base or crust material are useful specimens.</li>
        <li>CSF PCR may be used when VZV neurological infection is suspected.</li>
    </ul>

    <h3>C. Serology</h3>
    <ul>
        <li>VZV-specific IgG indicates previous infection or vaccination and can help assess immunity.</li>
        <li>Serology may be useful in selected cases when immunity status is uncertain.</li>
        <li>IgM has limitations and should not be relied upon alone to diagnose acute infection or reactivation.</li>
    </ul>

    <h3>D. Viral culture</h3>
    <p>Viral culture is less commonly used because it is less sensitive and slower than molecular testing.</p>

    <h2>10. Treatment</h2>

    <h3>A. Treatment of uncomplicated varicella</h3>
    <ul>
        <li>Supportive care, adequate fluids and rest.</li>
        <li>Calamine lotion or other suitable measures may help relieve itching.</li>
        <li>Paracetamol may be used for fever when appropriate.</li>
        <li>Avoid aspirin in children with varicella because of the association with Reye syndrome.</li>
        <li>Ibuprofen is generally avoided when possible because of an association with severe bacterial skin and soft tissue complications.</li>
    </ul>

    <h3>B. Antiviral treatment</h3>
    <ul>
        <li>Acyclovir is an important antiviral used for VZV infection.</li>
        <li>Valacyclovir is an oral antiviral option for suitable patients.</li>
        <li>Famciclovir is another option for herpes zoster in appropriate adults.</li>
        <li>Early treatment of herpes zoster, ideally within 72 hours of rash onset, can reduce acute symptoms and lesion progression.</li>
        <li>Intravenous acyclovir is used for severe, disseminated or complicated infection and selected high-risk patients.</li>
    </ul>

    <h3>C. Postherpetic neuralgia</h3>
    <p>Management may include neuropathic pain medicines such as gabapentin, pregabalin or selected antidepressants, as well as topical therapies and appropriate pain management.</p>

    <h2>11. Prevention</h2>

    <h3>A. Varicella vaccination</h3>
    <p>Varicella vaccines are live attenuated vaccines. Vaccination helps prevent primary infection and reduces the risk of severe disease.</p>
    <ul>
        <li>Vaccination is used according to national immunisation recommendations.</li>
        <li>It is generally contraindicated during pregnancy and in certain severely immunocompromised individuals.</li>
        <li>Post-exposure vaccination may prevent or modify disease in eligible susceptible individuals when given promptly.</li>
    </ul>

    <h3>B. Zoster vaccination</h3>
    <p>Recombinant zoster vaccine is a non-live vaccine used to reduce the risk of shingles and its complications in eligible adults according to local recommendations.</p>

    <h3>C. Post-exposure prophylaxis</h3>
    <ul>
        <li>Assess exposure and previous immunity.</li>
        <li>Eligible susceptible individuals may receive varicella vaccination after exposure.</li>
        <li>Varicella-zoster immune globulin may be indicated for selected high-risk susceptible individuals who cannot receive the live vaccine.</li>
        <li>Antiviral prophylaxis may be considered in selected circumstances under specialist guidance.</li>
    </ul>

    <h3>D. Infection control</h3>
    <ul>
        <li>Airborne and contact precautions are used in healthcare settings for varicella and disseminated zoster.</li>
        <li>Localised zoster in an immunocompetent patient may require covering lesions and standard precautions, according to infection-control guidance.</li>
        <li>Susceptible high-risk individuals should avoid exposure.</li>
    </ul>

    <h2>12. Difference between varicella and herpes zoster</h2>
    <table>
        <thead>
            <tr>
                <th>Feature</th>
                <th>Varicella</th>
                <th>Herpes zoster</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Mechanism</td>
                <td>Primary infection</td>
                <td>Reactivation</td>
            </tr>
            <tr>
                <td>Common name</td>
                <td>Chickenpox</td>
                <td>Shingles</td>
            </tr>
            <tr>
                <td>Rash distribution</td>
                <td>Generalised</td>
                <td>Dermatomal</td>
            </tr>
            <tr>
                <td>Laterality</td>
                <td>Widespread</td>
                <td>Usually unilateral</td>
            </tr>
            <tr>
                <td>Lesions</td>
                <td>Different stages simultaneously</td>
                <td>Grouped vesicles in an affected dermatome</td>
            </tr>
            <tr>
                <td>Common age pattern</td>
                <td>Often childhood</td>
                <td>More common with increasing age</td>
            </tr>
            <tr>
                <td>Important complication</td>
                <td>Varicella pneumonia</td>
                <td>Postherpetic neuralgia</td>
            </tr>
        </tbody>
    </table>

    <h2>13. Important examination points</h2>
    <ul>
        <li>VZV is HHV-3.</li>
        <li>It belongs to the family Herpesviridae.</li>
        <li>It is an enveloped, double-stranded DNA virus.</li>
        <li>Primary infection causes chickenpox.</li>
        <li>Reactivation causes shingles.</li>
        <li>Latency occurs in sensory ganglia.</li>
        <li>Chickenpox produces lesions in successive crops and different stages.</li>
        <li>Shingles usually follows a unilateral dermatome.</li>
        <li>Postherpetic neuralgia is a major complication of herpes zoster.</li>
        <li>PCR from lesion material is a preferred confirmatory test.</li>
        <li>Acyclovir is an important antiviral drug.</li>
        <li>Varicella vaccine is live attenuated; recombinant zoster vaccine is non-live.</li>
    </ul>

    <div class="info-box">
        <strong>Clinical pearl:</strong> A patient with a painful unilateral vesicular rash following a dermatome most likely has herpes zoster due to reactivation of latent VZV.
    </div>
    `,

    revision: `
    <h2>VZV: High-yield revision</h2>

    <h3>Classification</h3>
    <ul>
        <li>Human herpesvirus 3 (HHV-3).</li>
        <li>Family: Herpesviridae.</li>
        <li>Subfamily: Alphaherpesvirinae.</li>
        <li>Genome: Linear double-stranded DNA.</li>
        <li>Envelope: Present.</li>
    </ul>

    <h3>Two major diseases</h3>
    <ul>
        <li>Primary infection = Varicella (chickenpox).</li>
        <li>Reactivation = Herpes zoster (shingles).</li>
    </ul>

    <h3>Pathogenesis</h3>
    <ul>
        <li>Entry mainly through respiratory mucosa.</li>
        <li>Initial replication and viraemia.</li>
        <li>Spread to skin causes chickenpox.</li>
        <li>Latency in sensory ganglia.</li>
        <li>Reactivation causes dermatomal shingles.</li>
    </ul>

    <h3>Clinical features</h3>
    <ul>
        <li>Chickenpox: generalised itchy vesicular rash.</li>
        <li>Lesions appear in successive crops.</li>
        <li>Different lesion stages are visible simultaneously.</li>
        <li>Shingles: painful, unilateral dermatomal vesicles.</li>
        <li>Hutchinson sign: vesicles on the tip or side of the nose, suggesting nasociliary involvement.</li>
        <li>Ramsay Hunt syndrome: ear vesicles with facial nerve palsy.</li>
    </ul>

    <h3>Important complications</h3>
    <ul>
        <li>Varicella: bacterial skin infection, pneumonia and cerebellar ataxia.</li>
        <li>Zoster: postherpetic neuralgia and ocular complications.</li>
        <li>Pregnancy: congenital varicella syndrome and neonatal varicella.</li>
    </ul>

    <h3>Diagnosis and treatment</h3>
    <ul>
        <li>Preferred confirmation: VZV PCR from lesion material.</li>
        <li>CSF PCR: useful in suspected neurological infection.</li>
        <li>Antiviral drugs: acyclovir, valacyclovir and famciclovir.</li>
        <li>Severe disease: intravenous acyclovir may be required.</li>
    </ul>

    <h3>Prevention</h3>
    <ul>
        <li>Varicella vaccine: live attenuated.</li>
        <li>Recombinant zoster vaccine: non-live.</li>
        <li>Selected high-risk exposures: consider VZV immune globulin.</li>
    </ul>

    <h3>Exam memory points</h3>
    <ul>
        <li>HHV-3 = VZV.</li>
        <li>Chickenpox = primary infection.</li>
        <li>Shingles = reactivation.</li>
        <li>Latency = sensory ganglia.</li>
        <li>Dermatomal painful rash = herpes zoster.</li>
        <li>Persistent pain after shingles = postherpetic neuralgia.</li>
        <li>Best lesion confirmation = PCR.</li>
    </ul>
    `
},

{
    id: "epstein-barr-virus",
    title: "19. Epstein-Barr Virus (EBV)",

    detail: `
    <h2>1. Introduction</h2>
    <p>Epstein-Barr virus (EBV), also known as human herpesvirus 4 (HHV-4), is a member of the family Herpesviridae and subfamily Gammaherpesvirinae.</p>

    <p>EBV is a widespread human virus that establishes lifelong infection. It is best known for causing infectious mononucleosis and is associated with several malignancies.</p>

    <h2>2. Classification</h2>
    <ul>
        <li>Family: Herpesviridae.</li>
        <li>Subfamily: Gammaherpesvirinae.</li>
        <li>Virus: Epstein-Barr virus.</li>
        <li>Human herpesvirus designation: HHV-4.</li>
        <li>Genome: Linear double-stranded DNA.</li>
        <li>Envelope: Present.</li>
        <li>Latency: Mainly in B lymphocytes.</li>
    </ul>

    <h2>3. Structure and important viral proteins</h2>
    <p>EBV is an enveloped virus with an icosahedral capsid and a double-stranded DNA genome.</p>

    <h3>Important viral proteins</h3>
    <ul>
        <li><strong>gp350/220:</strong> Major envelope glycoprotein involved in attachment to CD21 (complement receptor 2) on B lymphocytes.</li>
        <li><strong>gp42:</strong> Participates in entry into B cells through interaction with HLA class II molecules.</li>
        <li><strong>EBNA proteins:</strong> Epstein-Barr nuclear antigens involved in viral genome maintenance and regulation of infected cells.</li>
        <li><strong>LMP1:</strong> Latent membrane protein that mimics certain CD40 signalling effects and promotes B-cell survival and proliferation.</li>
        <li><strong>LMP2:</strong> Helps maintain latent infection by influencing B-cell receptor signalling.</li>
    </ul>

    <h2>4. Transmission and epidemiology</h2>
    <ul>
        <li>Primarily transmitted through saliva.</li>
        <li>May spread through kissing and sharing saliva-contaminated objects.</li>
        <li>Less commonly transmitted through blood transfusion or organ transplantation.</li>
        <li>Primary infection commonly occurs during childhood in many populations.</li>
        <li>Infection acquired during adolescence or adulthood is more likely to present as infectious mononucleosis.</li>
        <li>After primary infection, EBV persists throughout life.</li>
    </ul>

    <p>The incubation period for infectious mononucleosis is commonly around 4–6 weeks.</p>

    <h2>5. Pathogenesis</h2>

    <h3>A. Entry and initial infection</h3>
    <ol>
        <li>EBV enters mainly through the oropharyngeal mucosa following exposure to infected saliva.</li>
        <li>It infects susceptible epithelial cells and B lymphocytes.</li>
        <li>Viral gp350/220 binds to CD21 on B lymphocytes.</li>
        <li>Additional viral glycoproteins facilitate entry into the cell.</li>
        <li>Infected B cells undergo activation and proliferation.</li>
    </ol>

    <h3>B. Immune response</h3>
    <p>The host immune response, particularly cytotoxic CD8-positive T lymphocytes, plays a major role in controlling EBV-infected B cells.</p>

    <p>The atypical lymphocytes seen in infectious mononucleosis are mainly activated cytotoxic T cells responding to EBV-infected B lymphocytes. They are not themselves the infected B cells.</p>

    <h3>C. Latency</h3>
    <p>EBV establishes lifelong latency in memory B lymphocytes. Different latency programmes involve expression of different combinations of viral proteins and RNAs.</p>

    <ul>
        <li>Latency I: Limited viral protein expression, classically including EBNA1; associated with Burkitt lymphoma.</li>
        <li>Latency II: Expression includes EBNA1 and latent membrane proteins such as LMP1 and LMP2; associated with some Hodgkin lymphomas and nasopharyngeal carcinomas.</li>
        <li>Latency III: Broad expression of latent EBV proteins, including multiple EBNAs and LMPs; commonly seen in post-transplant lymphoproliferative disorders.</li>
    </ul>

    <h2>6. Clinical manifestations</h2>

    <h3>A. Infectious mononucleosis</h3>
    <p>Infectious mononucleosis is the classic clinical presentation of primary EBV infection in adolescents and young adults.</p>

    <h4>Classic clinical triad</h4>
    <ol>
        <li>Fever.</li>
        <li>Pharyngitis or tonsillitis.</li>
        <li>Posterior cervical lymphadenopathy.</li>
    </ol>

    <h4>Other clinical features</h4>
    <ul>
        <li>Marked fatigue and malaise.</li>
        <li>Generalised lymphadenopathy.</li>
        <li>Splenomegaly.</li>
        <li>Hepatomegaly in some patients.</li>
        <li>Palatal petechiae.</li>
        <li>Periorbital oedema may occur.</li>
        <li>Occasional mild hepatitis with elevated liver enzymes.</li>
    </ul>

    <h3>B. Aminopenicillin-associated rash</h3>
    <p>Patients with infectious mononucleosis may develop a prominent maculopapular rash after receiving ampicillin or amoxicillin.</p>
    <p>This association is an important clinical examination point. The rash does not automatically establish a permanent penicillin allergy, and future allergy assessment may be appropriate.</p>

    <h3>C. EBV-associated oral hairy leukoplakia</h3>
    <ul>
        <li>Usually occurs in immunocompromised individuals, particularly people with advanced HIV infection.</li>
        <li>Produces white, corrugated or vertically ridged plaques, commonly on the lateral borders of the tongue.</li>
        <li>Lesions are generally non-scrapable.</li>
        <li>It is caused by EBV infection of oral epithelial cells.</li>
    </ul>

    <h2>7. EBV and malignancy</h2>
    <p>EBV is associated with several lymphoid and epithelial malignancies.</p>

    <h3>A. Burkitt lymphoma</h3>
    <ul>
        <li>Strongly associated with EBV in endemic African Burkitt lymphoma.</li>
        <li>Frequently presents as a rapidly growing tumour involving the jaw or facial bones in endemic childhood cases.</li>
        <li>Abdominal involvement is common in sporadic cases.</li>
        <li>Characteristically associated with MYC gene translocation, commonly t(8;14).</li>
        <li>Histology shows a characteristic starry-sky appearance.</li>
        <li>In endemic areas, chronic malaria-associated immune dysregulation contributes to risk.</li>
    </ul>

    <h3>B. Nasopharyngeal carcinoma</h3>
    <ul>
        <li>Strong association with EBV, particularly non-keratinising nasopharyngeal carcinoma.</li>
        <li>May present with a neck mass, nasal obstruction, epistaxis or hearing symptoms.</li>
        <li>More common in certain geographical and ethnic populations.</li>
    </ul>

    <h3>C. Hodgkin lymphoma</h3>
    <p>EBV is associated with a subset of classical Hodgkin lymphoma cases. Viral proteins may contribute to survival and proliferation of malignant cells.</p>

    <h3>D. Other associated malignancies</h3>
    <ul>
        <li>Post-transplant lymphoproliferative disorders.</li>
        <li>Some gastric carcinomas.</li>
        <li>Some cases of extranodal NK/T-cell lymphoma.</li>
        <li>Primary central nervous system lymphoma in selected immunocompromised patients.</li>
    </ul>

    <h2>8. Laboratory diagnosis</h2>

    <h3>A. Full blood count and blood film</h3>
    <ul>
        <li>Lymphocytosis is common.</li>
        <li>Atypical lymphocytes may be seen on peripheral blood film.</li>
        <li>These are mainly reactive CD8-positive T lymphocytes.</li>
        <li>Mild thrombocytopenia or other cytopenias may occur.</li>
    </ul>

    <h3>B. Heterophile antibody test</h3>
    <p>The heterophile antibody test, commonly called the Monospot test, detects heterophile antibodies that may develop during infectious mononucleosis.</p>
    <ul>
        <li>Useful in appropriate adolescents and adults with a compatible clinical presentation.</li>
        <li>May be negative early in infection.</li>
        <li>Less sensitive in young children.</li>
        <li>A negative result does not exclude EBV infection.</li>
    </ul>

    <h3>C. EBV-specific serology</h3>
    <table>
        <thead>
            <tr>
                <th>Antibody</th>
                <th>Clinical interpretation</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>VCA IgM</td>
                <td>Usually indicates recent or acute infection.</td>
            </tr>
            <tr>
                <td>VCA IgG</td>
                <td>Appears during acute infection and usually persists for life.</td>
            </tr>
            <tr>
                <td>EBNA IgG</td>
                <td>Usually appears several weeks to months after primary infection and persists.</td>
            </tr>
            <tr>
                <td>EA antibodies</td>
                <td>May be present during active infection but are not independently diagnostic of reactivation.</td>
            </tr>
        </tbody>
    </table>

    <h3>Typical serological patterns</h3>
    <ul>
        <li><strong>Acute primary infection:</strong> VCA IgM positive, VCA IgG positive or developing, EBNA IgG negative.</li>
        <li><strong>Past infection:</strong> VCA IgG positive and EBNA IgG positive, with VCA IgM usually negative.</li>
        <li><strong>Suspected reactivation:</strong> Requires clinical interpretation; antibody patterns alone may not establish active disease.</li>
    </ul>

    <h3>D. Molecular diagnosis</h3>
    <p>EBV DNA PCR or quantitative viral load testing may be useful in selected patients, particularly immunocompromised individuals and those with suspected EBV-associated lymphoproliferative disease. It is not routinely required for uncomplicated infectious mononucleosis.</p>

    <h2>9. Treatment and management</h2>

    <h3>A. Infectious mononucleosis</h3>
    <ul>
        <li>Usually managed with supportive treatment.</li>
        <li>Rest and adequate hydration.</li>
        <li>Analgesics and antipyretics when appropriate.</li>
        <li>Avoid unnecessary antibiotics because the illness is viral.</li>
        <li>Avoid contact sports and strenuous activity during the period of splenic enlargement because of the risk of splenic rupture.</li>
    </ul>

    <h3>B. Corticosteroids</h3>
    <p>Corticosteroids are not routinely recommended for uncomplicated infectious mononucleosis. They may be considered in selected severe complications, such as significant upper airway obstruction or certain serious haematological complications, under specialist supervision.</p>

    <h3>C. Antiviral drugs</h3>
    <p>Acyclovir and related antiviral agents can reduce EBV replication in certain settings, but they have not demonstrated routine clinical benefit for uncomplicated infectious mononucleosis. They are not standard treatment for ordinary cases.</p>

    <h3>D. EBV-associated malignancies</h3>
    <p>Treatment depends on the particular malignancy and may include chemotherapy, immunotherapy, radiotherapy or reduction of immunosuppression in selected transplant-associated conditions.</p>

    <h2>10. Complications</h2>
    <ul>
        <li>Splenic enlargement and potentially life-threatening splenic rupture.</li>
        <li>Upper airway obstruction due to severe tonsillar enlargement.</li>
        <li>Hepatitis.</li>
        <li>Haemolytic anaemia.</li>
        <li>Thrombocytopenia.</li>
        <li>Neurological complications, including meningitis, encephalitis and Guillain-Barré syndrome.</li>
        <li>Rare severe EBV-associated lymphoproliferative disease.</li>
    </ul>

    <h2>11. Prevention</h2>
    <ul>
        <li>Avoid sharing drinks, utensils and items contaminated with saliva.</li>
        <li>Avoid kissing when infectious mononucleosis is suspected or active.</li>
        <li>Good infection-control practices are important in healthcare settings.</li>
        <li>There is currently no routinely licensed EBV vaccine.</li>
        <li>EBV can be shed in saliva even after symptoms have resolved, making complete prevention of transmission difficult.</li>
    </ul>

    <h2>12. Important differential diagnosis</h2>
    <p>Other conditions can produce a mononucleosis-like illness:</p>
    <ul>
        <li>Cytomegalovirus infection.</li>
        <li>Acute HIV infection.</li>
        <li>Toxoplasmosis.</li>
        <li>Some viral hepatitis infections.</li>
        <li>Other respiratory viral infections.</li>
    </ul>

    <h2>13. Important examination points</h2>
    <ul>
        <li>EBV is HHV-4.</li>
        <li>It belongs to the Gammaherpesvirinae subfamily.</li>
        <li>It infects B lymphocytes through CD21.</li>
        <li>It establishes latency in memory B cells.</li>
        <li>Infectious mononucleosis causes fever, pharyngitis and posterior cervical lymphadenopathy.</li>
        <li>Atypical lymphocytes are mainly reactive CD8-positive T cells.</li>
        <li>VCA IgM suggests acute primary infection.</li>
        <li>EBNA IgG generally indicates past infection when interpreted with other antibodies.</li>
        <li>Burkitt lymphoma is associated with MYC translocation and a starry-sky appearance.</li>
        <li>EBV is associated with nasopharyngeal carcinoma and some Hodgkin lymphomas.</li>
        <li>Splenic rupture is an important complication of infectious mononucleosis.</li>
    </ul>

    <div class="info-box">
        <strong>Clinical pearl:</strong> A young adult with fever, sore throat, posterior cervical lymphadenopathy, atypical lymphocytosis and splenomegaly should raise suspicion for infectious mononucleosis due to EBV.
    </div>
    `,

    revision: `
    <h2>EBV: High-yield revision</h2>

    <h3>Classification</h3>
    <ul>
        <li>Human herpesvirus 4 (HHV-4).</li>
        <li>Family: Herpesviridae.</li>
        <li>Subfamily: Gammaherpesvirinae.</li>
        <li>Genome: Linear double-stranded DNA.</li>
        <li>Envelope: Present.</li>
    </ul>

    <h3>Transmission and target cells</h3>
    <ul>
        <li>Transmission: Mainly saliva.</li>
        <li>Major target: B lymphocytes.</li>
        <li>Attachment: gp350/220 binds CD21.</li>
        <li>Latency: Memory B lymphocytes.</li>
    </ul>

    <h3>Classic disease: Infectious mononucleosis</h3>
    <ul>
        <li>Fever.</li>
        <li>Pharyngitis or tonsillitis.</li>
        <li>Posterior cervical lymphadenopathy.</li>
        <li>Splenomegaly.</li>
        <li>Fatigue and malaise.</li>
        <li>Atypical lymphocytes: mainly reactive CD8-positive T cells.</li>
    </ul>

    <h3>Important associations</h3>
    <ul>
        <li>Burkitt lymphoma.</li>
        <li>Nasopharyngeal carcinoma.</li>
        <li>Some Hodgkin lymphomas.</li>
        <li>Post-transplant lymphoproliferative disorders.</li>
        <li>Oral hairy leukoplakia.</li>
    </ul>

    <h3>Diagnosis</h3>
    <ul>
        <li>Full blood count: lymphocytosis.</li>
        <li>Blood film: atypical reactive lymphocytes.</li>
        <li>Monospot: heterophile antibodies.</li>
        <li>VCA IgM: recent or acute infection.</li>
        <li>VCA IgG: usually persists for life.</li>
        <li>EBNA IgG: usually indicates past infection.</li>
        <li>EBV PCR: useful in selected immunocompromised patients.</li>
    </ul>

    <h3>Treatment</h3>
    <ul>
        <li>Supportive treatment for uncomplicated mononucleosis.</li>
        <li>Avoid contact sports during the period of splenic enlargement.</li>
        <li>Avoid routine ampicillin or amoxicillin in suspected EBV mononucleosis.</li>
        <li>Corticosteroids only for selected severe complications.</li>
        <li>Antivirals are not routinely indicated for uncomplicated disease.</li>
    </ul>

    <h3>Important complications</h3>
    <ul>
        <li>Splenic rupture.</li>
        <li>Airway obstruction.</li>
        <li>Hepatitis.</li>
        <li>Haemolytic anaemia.</li>
        <li>Neurological complications.</li>
    </ul>

    <h3>Exam memory points</h3>
    <ul>
        <li>HHV-4 = EBV.</li>
        <li>CD21 = B-cell entry receptor.</li>
        <li>CD8 T cells = atypical reactive lymphocytes.</li>
        <li>VCA IgM = acute infection.</li>
        <li>EBNA IgG = usually past infection.</li>
        <li>Burkitt lymphoma = MYC translocation, t(8;14).</li>
        <li>Nasopharyngeal carcinoma = important EBV association.</li>
        <li>Splenic rupture = serious complication.</li>
    </ul>
    `
},

{
    id: "cytomegalovirus",
    title: "20. Cytomegalovirus (CMV)",

    detail: `
    <h2>1. Introduction and Classification</h2>

    <p>Cytomegalovirus (CMV) is a member of the Herpesviridae family. It is a widespread human pathogen that usually causes asymptomatic or mild infection in immunocompetent individuals but can cause severe disease in fetuses, newborns and immunocompromised patients.</p>

    <ul>
        <li><strong>Family:</strong> Herpesviridae</li>
        <li><strong>Subfamily:</strong> Betaherpesvirinae</li>
        <li><strong>Genus:</strong> Cytomegalovirus</li>
        <li><strong>Species:</strong> Human cytomegalovirus (HHV-5)</li>
        <li><strong>Genome:</strong> Linear double-stranded DNA.</li>
        <li><strong>Structure:</strong> Enveloped virus with an icosahedral capsid and tegument.</li>
    </ul>

    <h2>2. General Characteristics</h2>

    <ul>
        <li>CMV is an enveloped double-stranded DNA virus.</li>
        <li>It is relatively species-specific, with humans serving as its natural host.</li>
        <li>It has the largest genome among human herpesviruses.</li>
        <li>It establishes lifelong latency after primary infection.</li>
        <li>It can reactivate when cellular immunity becomes impaired.</li>
        <li>Infected cells may become enlarged, a phenomenon called cytomegaly.</li>
    </ul>

    <h2>3. Transmission</h2>

    <p>CMV is transmitted through contact with infected body fluids.</p>

    <ul>
        <li>Saliva and urine, particularly from young children.</li>
        <li>Sexual contact through genital secretions.</li>
        <li>Breast milk.</li>
        <li>Transplacental transmission from mother to fetus.</li>
        <li>Exposure during childbirth.</li>
        <li>Organ transplantation and blood transfusion.</li>
    </ul>

    <p>CMV may be shed intermittently in saliva, urine and genital secretions, even by individuals without symptoms.</p>

    <h2>4. Pathogenesis and Latency</h2>

    <ol>
        <li>CMV enters the body through mucosal surfaces or infected body fluids.</li>
        <li>It infects susceptible epithelial cells, endothelial cells and other cell types.</li>
        <li>The virus replicates and may spread through the bloodstream, including within infected leukocytes.</li>
        <li>It establishes latency mainly in cells of the monocyte-myeloid lineage, including hematopoietic progenitor cells.</li>
        <li>When cellular immunity is weakened, latent CMV may reactivate and cause disease.</li>
    </ol>

    <p><strong>Important:</strong> Cell-mediated immunity, especially CD4 and CD8 T-cell responses, is essential for controlling CMV infection.</p>

    <h2>5. Clinical Manifestations</h2>

    <h3>A. Infection in Immunocompetent Individuals</h3>

    <p>Most infections are asymptomatic. Some patients develop a mononucleosis-like illness characterized by:</p>

    <ul>
        <li>Prolonged fever.</li>
        <li>Fatigue and malaise.</li>
        <li>Lymphadenopathy may occur.</li>
        <li>Hepatitis with elevated liver enzymes.</li>
    </ul>

    <p>Unlike Epstein-Barr virus infectious mononucleosis, CMV mononucleosis is usually heterophile-antibody negative and often has less prominent pharyngitis and lymphadenopathy.</p>

    <h3>B. Congenital CMV Infection</h3>

    <p>Congenital CMV occurs when the virus is transmitted from an infected mother to the fetus during pregnancy. It is one of the leading infectious causes of congenital sensorineural hearing loss.</p>

    <p>Many infected newborns have no obvious symptoms at birth, but some develop significant disease.</p>

    <p><strong>Clinical features include:</strong></p>

    <ul>
        <li>Sensorineural hearing loss, which may be delayed or progressive.</li>
        <li>Microcephaly.</li>
        <li>Periventricular intracranial calcifications.</li>
        <li>Seizures and neurological impairment.</li>
        <li>Chorioretinitis.</li>
        <li>Hepatosplenomegaly.</li>
        <li>Jaundice and hepatitis.</li>
        <li>Thrombocytopenia and petechiae.</li>
        <li>Intrauterine growth restriction.</li>
    </ul>

    <p><strong>Classic examination association:</strong> Congenital CMV is associated with periventricular calcifications, whereas congenital toxoplasmosis classically produces more diffuse intracranial calcifications.</p>

    <h3>C. CMV in Immunocompromised Patients</h3>

    <p>Severe CMV disease occurs particularly in patients with advanced HIV infection, organ transplant recipients and patients receiving immunosuppressive treatment.</p>

    <h4>1. CMV Retinitis</h4>
    <ul>
        <li>Commonly occurs in severe immunosuppression.</li>
        <li>Causes blurred vision, floaters and visual field defects.</li>
        <li>May progress to blindness if untreated.</li>
        <li>Fundoscopy may reveal retinal haemorrhages and areas of necrotizing retinitis.</li>
        <li>Classically described as having a pizza-pie or cottage-cheese-and-ketchup appearance.</li>
    </ul>

    <h4>2. CMV Gastrointestinal Disease</h4>
    <ul>
        <li>Esophagitis may cause painful swallowing (odynophagia).</li>
        <li>Colitis may cause abdominal pain, fever and bloody diarrhoea.</li>
        <li>Endoscopy may reveal mucosal ulceration.</li>
    </ul>

    <h4>3. CMV Pneumonitis</h4>
    <ul>
        <li>May occur in transplant recipients and severely immunocompromised patients.</li>
        <li>Features include fever, cough, dyspnoea and hypoxia.</li>
        <li>Imaging may show diffuse pulmonary infiltrates.</li>
    </ul>

    <h4>4. Other Manifestations</h4>
    <ul>
        <li>Hepatitis.</li>
        <li>Encephalitis and other neurological complications.</li>
        <li>Bone marrow suppression.</li>
        <li>Disseminated CMV infection involving multiple organs.</li>
    </ul>

    <h2>6. Laboratory Diagnosis</h2>

    <h3>A. Polymerase Chain Reaction (PCR)</h3>
    <ul>
        <li>CMV DNA PCR detects viral genetic material.</li>
        <li>Quantitative PCR measures CMV viral load in blood.</li>
        <li>Useful for monitoring patients at risk of CMV disease, particularly transplant recipients.</li>
        <li>Blood PCR alone does not always establish tissue-invasive disease.</li>
    </ul>

    <h3>B. Serology</h3>
    <ul>
        <li><strong>CMV IgM:</strong> May indicate recent or active infection, but can persist or appear during reactivation.</li>
        <li><strong>CMV IgG:</strong> Indicates previous exposure or infection.</li>
        <li><strong>IgG avidity:</strong> Helps estimate the timing of primary infection, particularly in pregnancy. Low avidity supports recent primary infection, while high avidity generally supports older infection.</li>
    </ul>

    <p>Serology must be interpreted in the clinical context. Maternal antibody results alone cannot diagnose congenital CMV in a newborn.</p>

    <h3>C. Histopathology</h3>

    <p>CMV-infected cells may show:</p>

    <ul>
        <li>Enlarged cells, known as cytomegalic cells.</li>
        <li>Large intranuclear inclusion bodies surrounded by a clear halo.</li>
        <li>Characteristic appearance described as an <strong>owl's eye inclusion body</strong>.</li>
        <li>Intranuclear and sometimes intracytoplasmic inclusions.</li>
    </ul>

    <h3>D. Diagnosis of Congenital CMV</h3>

    <ul>
        <li>CMV PCR from saliva or urine collected within the first 21 days of life is used to establish congenital infection.</li>
        <li>A positive saliva result should generally be confirmed using urine PCR.</li>
        <li>Testing after 21 days may not reliably distinguish congenital from postnatal infection.</li>
    </ul>

    <h2>7. Treatment</h2>

    <h3>A. Ganciclovir</h3>
    <ul>
        <li>Important antiviral used for serious CMV disease.</li>
        <li>Inhibits viral DNA synthesis after activation by viral enzymes.</li>
        <li>Can be administered intravenously.</li>
        <li>Important adverse effect: bone marrow suppression, especially neutropenia.</li>
    </ul>

    <h3>B. Valganciclovir</h3>
    <ul>
        <li>Oral prodrug of ganciclovir.</li>
        <li>Used for selected CMV infections and prevention or treatment in transplant recipients.</li>
        <li>May be used in selected infants with symptomatic congenital CMV under specialist supervision.</li>
    </ul>

    <h3>C. Foscarnet</h3>
    <ul>
        <li>Used in selected cases of ganciclovir-resistant CMV or when ganciclovir cannot be used.</li>
        <li>Directly inhibits viral DNA polymerase.</li>
        <li>Important adverse effects include nephrotoxicity and electrolyte disturbances.</li>
    </ul>

    <h3>D. Cidofovir</h3>
    <ul>
        <li>Alternative antiviral for selected resistant CMV infections.</li>
        <li>Inhibits viral DNA polymerase.</li>
        <li>Major adverse effect: nephrotoxicity.</li>
    </ul>

    <p><strong>Note:</strong> Uncomplicated CMV infection in immunocompetent individuals usually requires supportive care rather than antiviral treatment. Treatment decisions depend on disease severity and the patient's immune status.</p>

    <h2>8. Prevention</h2>

    <ul>
        <li>Handwashing, particularly after changing nappies or contact with young children's saliva and urine.</li>
        <li>Avoid sharing food, drinks and utensils with young children.</li>
        <li>Safer sexual practices.</li>
        <li>Screening and monitoring strategies in selected transplant settings.</li>
        <li>Appropriate use of antiviral prophylaxis or pre-emptive treatment in high-risk transplant recipients.</li>
    </ul>

    <p>There is currently no routinely licensed CMV vaccine for general use.</p>

    <h2>9. Important Examination Points</h2>

    <ul>
        <li>CMV is human herpesvirus 5 (HHV-5).</li>
        <li>It belongs to the Betaherpesvirinae subfamily.</li>
        <li>It causes lifelong latent infection.</li>
        <li>It produces owl's eye intranuclear inclusion bodies.</li>
        <li>Congenital CMV is associated with periventricular calcifications and sensorineural hearing loss.</li>
        <li>CMV retinitis is an important opportunistic infection in advanced HIV disease.</li>
        <li>Ganciclovir and valganciclovir are major anti-CMV drugs.</li>
        <li>Ganciclovir may cause bone marrow suppression.</li>
        <li>CMV is usually heterophile-antibody negative.</li>
        <li>CMV PCR is important in diagnosis and monitoring.</li>
    </ul>

    <h2>10. Comparison: CMV versus EBV</h2>

    <table>
        <thead>
            <tr>
                <th>Feature</th>
                <th>CMV</th>
                <th>EBV</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Human herpesvirus</td>
                <td>HHV-5</td>
                <td>HHV-4</td>
            </tr>
            <tr>
                <td>Subfamily</td>
                <td>Betaherpesvirinae</td>
                <td>Gammaherpesvirinae</td>
            </tr>
            <tr>
                <td>Main cellular association</td>
                <td>Monocyte-myeloid lineage latency</td>
                <td>B-cell infection and memory B-cell latency</td>
            </tr>
            <tr>
                <td>Mononucleosis</td>
                <td>Usually heterophile negative</td>
                <td>Often heterophile positive</td>
            </tr>
            <tr>
                <td>Characteristic finding</td>
                <td>Owl's eye inclusions</td>
                <td>Atypical reactive lymphocytes</td>
            </tr>
            <tr>
                <td>Congenital disease</td>
                <td>Important cause of congenital infection</td>
                <td>Not a typical major cause of congenital disease</td>
            </tr>
            <tr>
                <td>Important malignancy associations</td>
                <td>No established classic malignancy association comparable to EBV</td>
                <td>Burkitt lymphoma, Hodgkin lymphoma and nasopharyngeal carcinoma</td>
            </tr>
            <tr>
                <td>Important antivirals</td>
                <td>Ganciclovir and valganciclovir</td>
                <td>No routine antiviral treatment for uncomplicated infectious mononucleosis</td>
            </tr>
        </tbody>
    </table>
    `,

    revision: `
    <h2>CMV — Rapid Revision Notes</h2>

    <h3>Classification</h3>
    <ul>
        <li>Family: Herpesviridae.</li>
        <li>Subfamily: Betaherpesvirinae.</li>
        <li>Human herpesvirus 5 (HHV-5).</li>
        <li>Enveloped, linear double-stranded DNA virus.</li>
        <li>Establishes lifelong latency in the monocyte-myeloid lineage.</li>
    </ul>

    <h3>Transmission</h3>
    <ul>
        <li>Saliva and urine.</li>
        <li>Sexual contact.</li>
        <li>Breast milk.</li>
        <li>Transplacental transmission.</li>
        <li>Blood transfusion and organ transplantation.</li>
    </ul>

    <h3>Clinical Manifestations</h3>
    <ul>
        <li>Usually asymptomatic in healthy individuals.</li>
        <li>Heterophile-negative mononucleosis-like illness.</li>
        <li>Congenital infection: hearing loss, microcephaly and periventricular calcifications.</li>
        <li>Immunocompromised patients: retinitis, colitis, esophagitis and pneumonitis.</li>
    </ul>

    <h3>Classic Diagnostic Findings</h3>
    <ul>
        <li>Owl's eye intranuclear inclusion bodies.</li>
        <li>CMV DNA detected by PCR.</li>
        <li>Quantitative PCR helps monitor viral load.</li>
        <li>Congenital CMV: saliva or urine PCR within the first 21 days of life.</li>
    </ul>

    <h3>Treatment</h3>
    <ul>
        <li>Ganciclovir — important treatment for serious CMV disease.</li>
        <li>Valganciclovir — oral prodrug of ganciclovir.</li>
        <li>Foscarnet — option for selected resistant infections.</li>
        <li>Cidofovir — alternative in selected cases.</li>
    </ul>

    <h3>High-Yield Examination Associations</h3>
    <ul>
        <li>HHV-5 = CMV.</li>
        <li>Owl's eye inclusions = CMV.</li>
        <li>Periventricular calcifications = congenital CMV.</li>
        <li>Sensorineural hearing loss = important congenital CMV complication.</li>
        <li>Retinitis in advanced HIV = think CMV.</li>
        <li>Ganciclovir = bone marrow suppression.</li>
        <li>Foscarnet = nephrotoxicity and electrolyte disturbances.</li>
    </ul>
    `
},

{
    id: "hhv-6-7",
    title: "21. Human Herpesvirus 6 and 7 (HHV-6 and HHV-7)",

    detail: `
    <h2>1. Introduction and Classification</h2>

    <p>Human herpesviruses 6 and 7 are members of the Herpesviridae family. They are widespread viruses that commonly infect children during early life. HHV-6 is strongly associated with roseola infantum, also known as exanthem subitum or sixth disease.</p>

    <ul>
        <li><strong>Family:</strong> Herpesviridae</li>
        <li><strong>Subfamily:</strong> Betaherpesvirinae</li>
        <li><strong>HHV-6:</strong> Includes HHV-6A and HHV-6B.</li>
        <li><strong>HHV-7:</strong> Human herpesvirus 7.</li>
        <li><strong>Genome:</strong> Linear double-stranded DNA.</li>
        <li><strong>Structure:</strong> Enveloped viruses with an icosahedral capsid.</li>
    </ul>

    <p>HHV-6B is the principal cause of classic roseola infantum. HHV-6A is less clearly associated with a specific clinical syndrome. HHV-7 can also cause roseola-like illness.</p>

    <h2>2. General Characteristics</h2>

    <ul>
        <li>Both viruses belong to the Betaherpesvirinae subfamily.</li>
        <li>They are enveloped double-stranded DNA viruses.</li>
        <li>Primary infection commonly occurs during childhood.</li>
        <li>They establish lifelong latency after primary infection.</li>
        <li>They can reactivate in immunocompromised individuals.</li>
        <li>HHV-6 has a strong association with T lymphocytes, particularly CD4-positive T cells.</li>
    </ul>

    <h2>3. Transmission</h2>

    <ul>
        <li>Saliva is an important route of transmission.</li>
        <li>Close contact with infected individuals facilitates spread.</li>
        <li>Primary infection commonly occurs during infancy or early childhood.</li>
        <li>Transmission may also occur through transplantation in selected circumstances.</li>
    </ul>

    <h2>4. Pathogenesis</h2>

    <ol>
        <li>The virus enters through mucosal surfaces, commonly following exposure to saliva.</li>
        <li>It infects susceptible immune cells, including T lymphocytes.</li>
        <li>Primary infection produces viraemia and a systemic immune response.</li>
        <li>HHV-6B may produce roseola infantum in young children.</li>
        <li>Following primary infection, the virus establishes lifelong latency.</li>
        <li>Reactivation may occur during severe immunosuppression.</li>
    </ol>

    <h3>Important Special Feature: Chromosomally Integrated HHV-6</h3>

    <p>HHV-6 has a unique biological feature: its DNA can integrate into human chromosomes. In some individuals, the integrated viral genome is inherited through the germline. This is called inherited chromosomally integrated HHV-6 (iciHHV-6).</p>

    <p>This is important because persistently high HHV-6 DNA levels in blood do not always indicate active viral replication. Clinicians must distinguish chromosomal integration from active infection.</p>

    <h2>5. Clinical Manifestations</h2>

    <h3>A. Roseola Infantum (Sixth Disease)</h3>

    <p>Roseola infantum is classically caused by HHV-6B and usually affects infants and young children, particularly between 6 months and 2 years of age.</p>

    <h4>Classical Clinical Presentation</h4>

    <ol>
        <li>Sudden onset of high fever, often around 39–40°C.</li>
        <li>Fever lasts approximately 3–5 days in typical cases.</li>
        <li>The fever resolves abruptly.</li>
        <li>A pink or rose-coloured maculopapular rash appears, usually beginning on the trunk.</li>
        <li>The rash may spread to the neck and proximal limbs.</li>
        <li>The rash usually disappears within a short period without scarring.</li>
    </ol>

    <p><strong>Classic examination clue:</strong> High fever followed by a rash as the fever subsides.</p>

    <h3>B. Febrile Seizures</h3>

    <ul>
        <li>HHV-6B infection is an important cause of febrile seizures in young children.</li>
        <li>Seizures are usually associated with the high fever of primary infection.</li>
        <li>Most febrile seizures are self-limiting, although clinical assessment is important to exclude other causes.</li>
    </ul>

    <h3>C. Neurological Complications</h3>

    <ul>
        <li>Encephalitis.</li>
        <li>Encephalopathy.</li>
        <li>Seizures, including prolonged seizures in some cases.</li>
        <li>Rare neurological complications following severe infection or reactivation.</li>
    </ul>

    <h3>D. Disease in Immunocompromised Patients</h3>

    <p>HHV-6, particularly HHV-6B, may reactivate in transplant recipients and other severely immunocompromised individuals.</p>

    <ul>
        <li>Encephalitis, particularly after allogeneic haematopoietic stem cell transplantation.</li>
        <li>Bone marrow suppression.</li>
        <li>Pneumonitis in selected cases.</li>
        <li>Other complications associated with viral reactivation.</li>
    </ul>

    <h3>E. HHV-7 Infection</h3>

    <ul>
        <li>Primary infection commonly occurs during childhood.</li>
        <li>It may cause a roseola-like febrile illness.</li>
        <li>It may be associated with febrile seizures.</li>
        <li>Most infections are mild or asymptomatic.</li>
        <li>Reactivation may occur in immunocompromised individuals.</li>
    </ul>

    <h2>6. Laboratory Diagnosis</h2>

    <h3>A. Clinical Diagnosis</h3>

    <p>Classic roseola infantum is usually diagnosed clinically based on the characteristic sequence of high fever followed by a rash after defervescence.</p>

    <h3>B. PCR Testing</h3>

    <ul>
        <li>PCR detects HHV-6 or HHV-7 DNA.</li>
        <li>It is useful in selected cases of encephalitis and suspected infection in immunocompromised patients.</li>
        <li>Quantitative PCR may help assess viral DNA levels.</li>
        <li>Results must be interpreted carefully because chromosomally integrated HHV-6 can produce persistently high DNA levels.</li>
    </ul>

    <h3>C. Serology</h3>

    <ul>
        <li>Specific IgM may support recent infection.</li>
        <li>IgG indicates previous exposure or immune response.</li>
        <li>Serology is not routinely required for typical uncomplicated roseola.</li>
    </ul>

    <h3>D. Other Investigations</h3>

    <p>In suspected neurological disease, cerebrospinal fluid examination and PCR may be required. However, a positive HHV-6 PCR result in cerebrospinal fluid must be interpreted alongside clinical findings and the possibility of chromosomal integration.</p>

    <h2>7. Treatment</h2>

    <h3>A. Uncomplicated Roseola</h3>

    <ul>
        <li>Usually requires supportive treatment.</li>
        <li>Encourage adequate fluid intake.</li>
        <li>Use appropriate antipyretics for fever and discomfort.</li>
        <li>Most children recover without specific antiviral treatment.</li>
    </ul>

    <h3>B. Severe HHV-6 Disease</h3>

    <p>Severe disease, particularly encephalitis in transplant recipients, requires specialist assessment.</p>

    <ul>
        <li><strong>Ganciclovir:</strong> An antiviral used in selected cases.</li>
        <li><strong>Foscarnet:</strong> Another important treatment option for severe HHV-6 disease.</li>
        <li>Choice of treatment depends on the clinical situation, drug toxicity and specialist guidance.</li>
    </ul>

    <p>These antivirals are not routinely indicated for uncomplicated roseola in otherwise healthy children.</p>

    <h2>8. Prevention</h2>

    <ul>
        <li>Hand hygiene and general infection-control practices.</li>
        <li>Reduce exposure to infected saliva where practical.</li>
        <li>Appropriate infection monitoring in selected transplant recipients.</li>
        <li>There is currently no routinely licensed vaccine for HHV-6 or HHV-7.</li>
    </ul>

    <h2>9. Differential Diagnosis of Roseola</h2>

    <table>
        <thead>
            <tr>
                <th>Condition</th>
                <th>Typical Features</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Roseola infantum</td>
                <td>High fever followed by rash after fever subsides.</td>
            </tr>
            <tr>
                <td>Measles</td>
                <td>Fever, cough, coryza, conjunctivitis and descending rash; Koplik spots may occur.</td>
            </tr>
            <tr>
                <td>Rubella</td>
                <td>Mild fever, lymphadenopathy and fine maculopapular rash.</td>
            </tr>
            <tr>
                <td>Scarlet fever</td>
                <td>Streptococcal pharyngitis with a fine sandpaper-like rash.</td>
            </tr>
            <tr>
                <td>Parvovirus B19</td>
                <td>Slapped-cheek appearance followed by a lacy rash.</td>
            </tr>
        </tbody>
    </table>

    <h2>10. Important Examination Points</h2>

    <ul>
        <li>HHV-6 and HHV-7 belong to Betaherpesvirinae.</li>
        <li>HHV-6B is the major cause of roseola infantum.</li>
        <li>Roseola is also called exanthem subitum or sixth disease.</li>
        <li>High fever is followed by a maculopapular rash as the fever subsides.</li>
        <li>HHV-6 is associated with febrile seizures in young children.</li>
        <li>HHV-6 may reactivate after transplantation and cause encephalitis.</li>
        <li>Chromosomally integrated HHV-6 can complicate PCR interpretation.</li>
        <li>Uncomplicated roseola is treated supportively.</li>
    </ul>
    `,

    revision: `
    <h2>HHV-6 and HHV-7 — Rapid Revision Notes</h2>

    <h3>Classification</h3>
    <ul>
        <li>Family: Herpesviridae.</li>
        <li>Subfamily: Betaherpesvirinae.</li>
        <li>Both are enveloped double-stranded DNA viruses.</li>
        <li>HHV-6 has two major variants: HHV-6A and HHV-6B.</li>
    </ul>

    <h3>Transmission and Pathogenesis</h3>
    <ul>
        <li>Saliva is an important route of transmission.</li>
        <li>Primary infection usually occurs in childhood.</li>
        <li>HHV-6 infects T lymphocytes, including CD4-positive cells.</li>
        <li>Both viruses establish lifelong latency.</li>
    </ul>

    <h3>Classic Clinical Disease</h3>
    <ul>
        <li>HHV-6B causes roseola infantum.</li>
        <li>Also called sixth disease or exanthem subitum.</li>
        <li>Usually affects infants and young children.</li>
        <li>High fever for approximately 3–5 days.</li>
        <li>Fever subsides, followed by a pink maculopapular rash.</li>
        <li>Associated with febrile seizures.</li>
    </ul>

    <h3>Other Important Complications</h3>
    <ul>
        <li>Encephalitis.</li>
        <li>Encephalopathy.</li>
        <li>Reactivation after transplantation.</li>
        <li>Bone marrow suppression in selected cases.</li>
    </ul>

    <h3>Diagnosis</h3>
    <ul>
        <li>Typical roseola is diagnosed clinically.</li>
        <li>PCR is useful in selected severe infections.</li>
        <li>Chromosomally integrated HHV-6 can cause persistently high DNA levels.</li>
    </ul>

    <h3>Treatment</h3>
    <ul>
        <li>Uncomplicated roseola: supportive treatment.</li>
        <li>Severe disease: specialist-directed ganciclovir or foscarnet in selected cases.</li>
        <li>No routinely licensed vaccine.</li>
    </ul>

    <h3>High-Yield Examination Associations</h3>
    <ul>
        <li>HHV-6B = Roseola infantum.</li>
        <li>Sixth disease = Exanthem subitum.</li>
        <li>High fever followed by rash = Roseola.</li>
        <li>HHV-6 = Febrile seizures in young children.</li>
        <li>HHV-6 reactivation = Important post-transplant complication.</li>
    </ul>
    `
},

{
    id: "hhv-8",
    title: "22. Human Herpesvirus 8 (HHV-8) — Kaposi Sarcoma",

    detail: `
    <h2>1. Introduction and Classification</h2>

    <p>Human herpesvirus 8 (HHV-8), also known as Kaposi sarcoma-associated herpesvirus (KSHV), is an oncogenic virus associated with several malignancies, particularly Kaposi sarcoma.</p>

    <ul>
        <li><strong>Family:</strong> Herpesviridae</li>
        <li><strong>Subfamily:</strong> Gammaherpesvirinae</li>
        <li><strong>Genus:</strong> Rhadinovirus</li>
        <li><strong>Genome:</strong> Linear double-stranded DNA.</li>
        <li><strong>Structure:</strong> Enveloped virus with an icosahedral capsid.</li>
    </ul>

    <p>HHV-8 establishes lifelong latent infection and has the ability to promote cellular proliferation and inhibit normal mechanisms of cell death.</p>

    <h2>2. Transmission</h2>

    <ul>
        <li>Saliva is an important route of transmission.</li>
        <li>Sexual contact, particularly through sexual exposure involving saliva and genital secretions.</li>
        <li>Blood exposure, including selected transfusion-related and transplantation-related transmission.</li>
        <li>Mother-to-child transmission may occur, although it is less common.</li>
    </ul>

    <h2>3. Pathogenesis and Oncogenic Mechanisms</h2>

    <p>HHV-8 infects several cell types, including endothelial cells, B lymphocytes and other cells.</p>

    <ol>
        <li>The virus enters susceptible cells following exposure.</li>
        <li>It establishes latent or lytic infection.</li>
        <li>During latency, viral proteins help infected cells survive and proliferate.</li>
        <li>Viral proteins interfere with cellular growth regulation, apoptosis and immune responses.</li>
        <li>Inflammatory signals and angiogenic factors promote the development of vascular lesions.</li>
        <li>In immunocompromised individuals, particularly those with advanced HIV disease, the risk of HHV-8-associated malignancies increases.</li>
    </ol>

    <h3>Important Viral Proteins</h3>

    <ul>
        <li><strong>LANA (latency-associated nuclear antigen):</strong> Helps maintain viral DNA in infected cells and interferes with tumour suppressor pathways.</li>
        <li><strong>vCyclin:</strong> Promotes cell-cycle progression.</li>
        <li><strong>vFLIP:</strong> Helps infected cells resist apoptosis and influences inflammatory signalling.</li>
        <li><strong>Viral interleukin-6 (vIL-6):</strong> Promotes cellular growth and inflammatory activity.</li>
        <li><strong>Viral chemokines:</strong> Contribute to inflammation and tumour microenvironment development.</li>
    </ul>

    <h2>4. Clinical Manifestations</h2>

    <h3>A. Kaposi Sarcoma</h3>

    <p>Kaposi sarcoma is an angioproliferative malignancy associated with HHV-8. It arises from cells with endothelial differentiation and is characterized by vascular proliferation.</p>

    <h4>Clinical Features</h4>

    <ul>
        <li>Red, purple, brown or violaceous skin lesions.</li>
        <li>Lesions may be flat patches, raised plaques or nodules.</li>
        <li>Commonly affects the skin of the lower limbs.</li>
        <li>May involve the oral cavity, particularly the palate.</li>
        <li>Visceral involvement may affect the gastrointestinal tract and lungs.</li>
        <li>Advanced disease may cause bleeding, swelling and organ dysfunction.</li>
    </ul>

    <h4>Histological Features</h4>

    <ul>
        <li>Spindle-shaped tumour cells.</li>
        <li>Abnormal slit-like vascular spaces.</li>
        <li>Extravasated red blood cells.</li>
        <li>Haemosiderin deposition.</li>
        <li>Inflammatory cell infiltrates.</li>
        <li>HHV-8 LANA immunohistochemistry is a useful diagnostic marker.</li>
    </ul>

    <h3>B. Types of Kaposi Sarcoma</h3>

    <table>
        <thead>
            <tr>
                <th>Type</th>
                <th>Characteristics</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Classic Kaposi sarcoma</td>
                <td>Usually occurs in older adults, often with lesions affecting the lower limbs.</td>
            </tr>
            <tr>
                <td>Endemic African Kaposi sarcoma</td>
                <td>Occurs in sub-Saharan Africa and may affect younger individuals, sometimes with lymph node or visceral involvement.</td>
            </tr>
            <tr>
                <td>Epidemic or AIDS-associated Kaposi sarcoma</td>
                <td>Associated with HIV infection and immunosuppression; may be aggressive and involve skin, mucosa and internal organs.</td>
            </tr>
            <tr>
                <td>Iatrogenic Kaposi sarcoma</td>
                <td>Occurs in patients receiving immunosuppressive treatment, particularly transplant recipients.</td>
            </tr>
        </tbody>
    </table>

    <h3>C. Primary Effusion Lymphoma (PEL)</h3>

    <ul>
        <li>An uncommon aggressive B-cell lymphoma associated with HHV-8.</li>
        <li>Often occurs in individuals with advanced HIV infection.</li>
        <li>Typically presents as malignant fluid accumulation in body cavities.</li>
        <li>Common sites include pleural, pericardial and peritoneal cavities.</li>
        <li>Usually lacks a prominent solid tumour mass.</li>
    </ul>

    <h3>D. Multicentric Castleman Disease (MCD)</h3>

    <ul>
        <li>HHV-8 is associated with a plasmablastic form of multicentric Castleman disease.</li>
        <li>May present with generalized lymphadenopathy.</li>
        <li>Features include fever, night sweats, weight loss and fatigue.</li>
        <li>May be accompanied by hepatosplenomegaly and systemic inflammation.</li>
        <li>Can occur in people with or without HIV, although HIV-associated disease is important clinically.</li>
    </ul>

    <h2>5. Laboratory Diagnosis</h2>

    <h3>A. Histopathology</h3>

    <ul>
        <li>Biopsy of a suspicious lesion is important for diagnosing Kaposi sarcoma.</li>
        <li>Histology typically demonstrates spindle cells and abnormal vascular spaces.</li>
        <li>Extravasated red blood cells and haemosiderin may be present.</li>
    </ul>

    <h3>B. Immunohistochemistry</h3>

    <p>Immunohistochemical staining for HHV-8 latency-associated nuclear antigen (LANA) is an important diagnostic method.</p>

    <h3>C. Molecular Testing</h3>

    <ul>
        <li>HHV-8 DNA can be detected by PCR in selected clinical specimens.</li>
        <li>Quantitative PCR may help assess viral DNA levels in selected settings.</li>
        <li>Detection of viral DNA alone does not necessarily establish a diagnosis of Kaposi sarcoma.</li>
    </ul>

    <h3>D. HIV Testing and Immune Assessment</h3>

    <ul>
        <li>HIV testing is important when Kaposi sarcoma is suspected.</li>
        <li>CD4 count and HIV viral load help assess immune status in patients with HIV.</li>
        <li>Further investigations depend on suspected skin, gastrointestinal, pulmonary or other visceral involvement.</li>
    </ul>

    <h2>6. Treatment</h2>

    <h3>A. Kaposi Sarcoma</h3>

    <ul>
        <li><strong>Antiretroviral therapy (ART):</strong> Essential in HIV-associated Kaposi sarcoma because immune restoration can improve disease control.</li>
        <li><strong>Local treatment:</strong> Selected small lesions may be managed using local therapies such as radiotherapy, excision or intralesional treatment.</li>
        <li><strong>Systemic chemotherapy:</strong> Liposomal doxorubicin is an important option for advanced or symptomatic disease.</li>
        <li><strong>Paclitaxel:</strong> May be used in selected patients with advanced disease or after other treatment.</li>
    </ul>

    <p>Management depends on disease extent, symptoms, immune status and the patient's overall clinical condition.</p>

    <h3>B. Primary Effusion Lymphoma</h3>

    <ul>
        <li>Requires specialist haematology and oncology management.</li>
        <li>Combination chemotherapy may be used.</li>
        <li>ART is important in patients with HIV.</li>
    </ul>

    <h3>C. HHV-8-Associated Multicentric Castleman Disease</h3>

    <ul>
        <li>Rituximab is an important treatment option.</li>
        <li>Additional chemotherapy may be required in selected severe cases.</li>
        <li>ART should be optimized in patients with HIV.</li>
    </ul>

    <h2>7. Prevention</h2>

    <ul>
        <li>Safer sexual practices.</li>
        <li>Appropriate infection-control practices.</li>
        <li>Early HIV diagnosis and effective ART.</li>
        <li>Careful management of immunosuppression in transplant recipients.</li>
        <li>There is currently no routinely licensed HHV-8 vaccine.</li>
    </ul>

    <h2>8. Important Examination Points</h2>

    <ul>
        <li>HHV-8 is also called Kaposi sarcoma-associated herpesvirus (KSHV).</li>
        <li>It belongs to the Gammaherpesvirinae subfamily.</li>
        <li>It is an oncogenic virus.</li>
        <li>It causes Kaposi sarcoma.</li>
        <li>It is associated with primary effusion lymphoma.</li>
        <li>It is associated with HHV-8-related multicentric Castleman disease.</li>
        <li>Kaposi sarcoma commonly produces violaceous skin and mucosal lesions.</li>
        <li>Histology demonstrates spindle cells and abnormal vascular spaces.</li>
        <li>HHV-8 LANA immunohistochemistry supports diagnosis.</li>
        <li>ART is central to the management of HIV-associated Kaposi sarcoma.</li>
    </ul>

    <h2>9. Comparison of Important Oncogenic Viruses</h2>

    <table>
        <thead>
            <tr>
                <th>Virus</th>
                <th>Major Malignancy Associations</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>EBV (HHV-4)</td>
                <td>Burkitt lymphoma, some Hodgkin lymphomas and nasopharyngeal carcinoma.</td>
            </tr>
            <tr>
                <td>HHV-8</td>
                <td>Kaposi sarcoma, primary effusion lymphoma and HHV-8-associated multicentric Castleman disease.</td>
            </tr>
            <tr>
                <td>HPV</td>
                <td>Cervical cancer and other anogenital and oropharyngeal cancers.</td>
            </tr>
            <tr>
                <td>HBV and HCV</td>
                <td>Hepatocellular carcinoma, through different mechanisms.</td>
            </tr>
        </tbody>
    </table>
    `,

    revision: `
    <h2>HHV-8 — Rapid Revision Notes</h2>

    <h3>Classification</h3>
    <ul>
        <li>Also called Kaposi sarcoma-associated herpesvirus (KSHV).</li>
        <li>Family: Herpesviridae.</li>
        <li>Subfamily: Gammaherpesvirinae.</li>
        <li>Genus: Rhadinovirus.</li>
        <li>Enveloped, linear double-stranded DNA virus.</li>
    </ul>

    <h3>Transmission</h3>
    <ul>
        <li>Saliva.</li>
        <li>Sexual contact.</li>
        <li>Selected blood and organ exposure routes.</li>
    </ul>

    <h3>Major Disease Associations</h3>
    <ul>
        <li>Kaposi sarcoma.</li>
        <li>Primary effusion lymphoma.</li>
        <li>HHV-8-associated multicentric Castleman disease.</li>
    </ul>

    <h3>Kaposi Sarcoma</h3>
    <ul>
        <li>Red, purple or violaceous skin and mucosal lesions.</li>
        <li>May affect the lower limbs, oral cavity and internal organs.</li>
        <li>Histology: spindle cells and slit-like vascular spaces.</li>
        <li>HHV-8 LANA staining is an important diagnostic marker.</li>
    </ul>

    <h3>Diagnosis</h3>
    <ul>
        <li>Lesion biopsy and histopathology.</li>
        <li>HHV-8 LANA immunohistochemistry.</li>
        <li>HIV testing and immune assessment where indicated.</li>
        <li>PCR in selected clinical settings.</li>
    </ul>

    <h3>Treatment</h3>
    <ul>
        <li>Optimize ART in HIV-associated disease.</li>
        <li>Liposomal doxorubicin for selected advanced Kaposi sarcoma.</li>
        <li>Paclitaxel is another option in selected cases.</li>
        <li>Rituximab is important in HHV-8-associated multicentric Castleman disease.</li>
    </ul>

    <h3>High-Yield Examination Associations</h3>
    <ul>
        <li>HHV-8 = Kaposi sarcoma-associated herpesvirus.</li>
        <li>Violaceous lesions = Kaposi sarcoma.</li>
        <li>Spindle cells and abnormal vascular spaces = Kaposi sarcoma.</li>
        <li>LANA immunohistochemistry = HHV-8 marker.</li>
        <li>HHV-8 = Primary effusion lymphoma.</li>
        <li>HHV-8 = Multicentric Castleman disease.</li>
    </ul>
    `
},

{
    id: "human-papillomavirus",
    title: "23. Human Papillomavirus (HPV)",

    detail: `
    <h2>1. Introduction and Classification</h2>

    <p>Human papillomavirus (HPV) is a group of DNA viruses that infect epithelial cells of the skin and mucous membranes. Some types cause benign lesions such as warts, while others are associated with precancerous lesions and malignancies.</p>

    <ul>
        <li><strong>Family:</strong> Papillomaviridae.</li>
        <li><strong>Genus:</strong> Alphapapillomavirus and other genera, depending on the HPV type.</li>
        <li><strong>Genome:</strong> Circular double-stranded DNA.</li>
        <li><strong>Envelope:</strong> Non-enveloped.</li>
        <li><strong>Capsid:</strong> Icosahedral.</li>
        <li><strong>Replication site:</strong> Nucleus of infected epithelial cells.</li>
    </ul>

    <p>HPV is not a herpesvirus. It belongs to the separate Papillomaviridae family.</p>

    <h2>2. Structure and General Characteristics</h2>

    <ul>
        <li>HPV is a small, non-enveloped virus.</li>
        <li>It contains a circular double-stranded DNA genome.</li>
        <li>The capsid consists mainly of two structural proteins: L1 and L2.</li>
        <li>L1 is the major capsid protein and is used in HPV vaccine production.</li>
        <li>It infects squamous epithelial cells.</li>
        <li>Viral replication is closely linked to epithelial cell differentiation.</li>
        <li>Different HPV types show preference for different epithelial sites.</li>
    </ul>

    <h2>3. Classification According to Cancer Risk</h2>

    <h3>A. Low-Risk HPV Types</h3>

    <p>These types are mainly associated with benign epithelial lesions rather than cervical cancer.</p>

    <ul>
        <li><strong>HPV 6 and 11:</strong> Responsible for most cases of anogenital warts.</li>
        <li>They may also cause recurrent respiratory papillomatosis.</li>
    </ul>

    <h3>B. High-Risk HPV Types</h3>

    <p>These types are associated with persistent infection, precancerous lesions and malignancies.</p>

    <ul>
        <li><strong>HPV 16:</strong> A major cause of cervical cancer and strongly associated with oropharyngeal and other anogenital cancers.</li>
        <li><strong>HPV 18:</strong> Another major cause of cervical cancer.</li>
        <li>Other high-risk types include HPV 31, 33, 35, 45, 52 and 58.</li>
    </ul>

    <p><strong>Important:</strong> Persistent infection with high-risk HPV types is the major viral risk factor for cervical cancer. Most HPV infections, however, clear spontaneously without causing cancer.</p>

    <h2>4. Transmission</h2>

    <ul>
        <li>Sexual contact, including vaginal, anal and oral contact.</li>
        <li>Direct skin-to-skin or mucosal contact with infected areas.</li>
        <li>Contact with infected genital skin, even when visible warts are absent.</li>
        <li>Vertical transmission from mother to child can occur but is uncommon.</li>
    </ul>

    <p>HPV may be transmitted even when the infected individual has no visible lesions or symptoms.</p>

    <h2>5. Pathogenesis</h2>

    <ol>
        <li>HPV gains access to basal epithelial cells, commonly through small breaks in the skin or mucosal surface.</li>
        <li>The virus infects basal keratinocytes.</li>
        <li>Viral DNA is maintained and replicated within infected epithelial cells.</li>
        <li>As infected cells differentiate and move towards the epithelial surface, viral replication and assembly occur.</li>
        <li>New viral particles are released from superficial epithelial cells.</li>
        <li>Persistent infection with high-risk HPV types may lead to cellular transformation and precancerous changes.</li>
    </ol>

    <h3>Oncogenic Proteins E6 and E7</h3>

    <p>The major mechanism through which high-risk HPV causes cancer involves two viral proteins: E6 and E7.</p>

    <ul>
        <li><strong>E6 protein:</strong> Promotes degradation of the p53 tumour suppressor protein, reducing apoptosis and allowing damaged cells to survive.</li>
        <li><strong>E7 protein:</strong> Binds and inactivates the retinoblastoma (Rb) tumour suppressor protein, disrupting normal cell-cycle control.</li>
    </ul>

    <p>The combined effects of E6 and E7 promote uncontrolled cell proliferation and accumulation of genetic abnormalities.</p>

    <p>Integration of high-risk HPV DNA into the host genome may occur during carcinogenesis. It can disrupt the E2 regulatory gene and contribute to increased E6 and E7 expression. However, integration is not required in every HPV-associated cancer.</p>

    <h2>6. Clinical Manifestations</h2>

    <h3>A. Common Cutaneous Warts</h3>

    <ul>
        <li>Common warts (verruca vulgaris): Usually occur on the hands and fingers.</li>
        <li>Plantar warts: Occur on the soles of the feet.</li>
        <li>Flat warts: Small, smooth, flat-topped lesions, often on the face or limbs.</li>
        <li>Periungual warts: Occur around the fingernails or toenails.</li>
    </ul>

    <h3>B. Anogenital Warts (Condylomata Acuminata)</h3>

    <ul>
        <li>Usually caused by low-risk HPV types 6 and 11.</li>
        <li>Appear as soft, flesh-coloured or pink papules.</li>
        <li>May have a cauliflower-like appearance.</li>
        <li>Can occur on the vulva, vagina, cervix, penis, scrotum and perianal region.</li>
        <li>May cause itching, discomfort or bleeding, although many are asymptomatic.</li>
    </ul>

    <h3>C. Cervical Intraepithelial Neoplasia (CIN)</h3>

    <p>Persistent high-risk HPV infection can cause precancerous changes in cervical epithelial cells.</p>

    <ul>
        <li><strong>CIN 1:</strong> Mild dysplasia, involving approximately the lower one-third of the epithelium.</li>
        <li><strong>CIN 2:</strong> Moderate dysplasia, involving approximately the lower two-thirds.</li>
        <li><strong>CIN 3:</strong> Severe dysplasia involving more than two-thirds or almost the full thickness of the epithelium; includes carcinoma in situ.</li>
    </ul>

    <p>CIN is not synonymous with invasive cervical cancer. It describes precancerous epithelial abnormalities.</p>

    <h3>D. HPV-Associated Malignancies</h3>

    <ul>
        <li>Cervical carcinoma.</li>
        <li>Anal carcinoma.</li>
        <li>Vulvar carcinoma.</li>
        <li>Vaginal carcinoma.</li>
        <li>Penile carcinoma.</li>
        <li>Some oropharyngeal cancers, particularly involving the tonsils and base of the tongue.</li>
    </ul>

    <h3>E. Recurrent Respiratory Papillomatosis</h3>

    <ul>
        <li>Usually associated with HPV types 6 and 11.</li>
        <li>Causes benign papillomas in the respiratory tract, particularly the larynx.</li>
        <li>May produce hoarseness and changes in voice.</li>
        <li>Severe disease may cause airway obstruction.</li>
        <li>Can occur in children or adults.</li>
    </ul>

    <h2>7. Laboratory Diagnosis</h2>

    <h3>A. Clinical Examination</h3>

    <p>Typical cutaneous and anogenital warts can often be diagnosed clinically.</p>

    <h3>B. Pap Smear (Cervical Cytology)</h3>

    <ul>
        <li>Detects abnormal cervical epithelial cells.</li>
        <li>May identify cellular changes associated with HPV infection.</li>
        <li>It does not directly detect HPV DNA.</li>
        <li>Abnormal results may require further evaluation, including colposcopy and biopsy.</li>
    </ul>

    <h3>C. HPV DNA Testing</h3>

    <ul>
        <li>Detects high-risk HPV genetic material.</li>
        <li>Can identify oncogenic HPV types, including HPV 16 and 18.</li>
        <li>Used in cervical cancer screening and risk assessment according to local guidelines.</li>
        <li>May be performed alongside or as an alternative to cervical cytology, depending on the screening programme.</li>
    </ul>

    <h3>D. Colposcopy and Cervical Biopsy</h3>

    <ul>
        <li>Colposcopy allows detailed examination of the cervix.</li>
        <li>Abnormal areas can be identified and biopsied.</li>
        <li>Histopathology helps determine the grade of cervical intraepithelial neoplasia.</li>
    </ul>

    <h3>E. Histopathology</h3>

    <p>A characteristic microscopic finding in HPV-infected epithelium is koilocytosis.</p>

    <ul>
        <li>Koilocytes are squamous epithelial cells with enlarged irregular nuclei.</li>
        <li>They show a clear perinuclear halo.</li>
        <li>Nuclear hyperchromasia and irregular nuclear membranes may be present.</li>
        <li>Koilocytosis is particularly associated with productive HPV infection.</li>
    </ul>

    <h2>8. Treatment</h2>

    <h3>A. Cutaneous Warts</h3>

    <ul>
        <li>Salicylic acid preparations.</li>
        <li>Cryotherapy using liquid nitrogen.</li>
        <li>Selected cases may require curettage or other local treatments.</li>
    </ul>

    <h3>B. Anogenital Warts</h3>

    <ul>
        <li>Imiquimod cream.</li>
        <li>Podophyllotoxin in appropriate patients.</li>
        <li>Cryotherapy.</li>
        <li>Trichloroacetic acid applied by a healthcare professional.</li>
        <li>Surgical removal or other ablative methods in selected cases.</li>
    </ul>

    <p>Treatment removes visible warts but does not necessarily eliminate HPV from the body. Recurrence is possible.</p>

    <h3>C. Cervical Precancerous Lesions</h3>

    <ul>
        <li>Management depends on the grade of the lesion, patient age, pregnancy status and clinical guidelines.</li>
        <li>Some low-grade lesions may be monitored because spontaneous regression can occur.</li>
        <li>Higher-grade lesions may require excisional or ablative treatment.</li>
        <li>Long-term follow-up is important.</li>
    </ul>

    <h3>D. HPV-Associated Cancers</h3>

    <p>Treatment depends on the site and stage of cancer and may involve:</p>

    <ul>
        <li>Surgery.</li>
        <li>Radiotherapy.</li>
        <li>Chemotherapy.</li>
        <li>Selected targeted or immunotherapy treatments.</li>
    </ul>

    <h2>9. Prevention</h2>

    <h3>A. HPV Vaccination</h3>

    <p>HPV vaccines protect against important HPV types responsible for cervical cancer and other HPV-related diseases.</p>

    <p>Examples include:</p>

    <ul>
        <li><strong>Bivalent vaccine:</strong> Protects against HPV 16 and 18.</li>
        <li><strong>Quadrivalent vaccine:</strong> Protects against HPV 6, 11, 16 and 18.</li>
        <li><strong>Nonavalent vaccine:</strong> Protects against HPV 6, 11, 16, 18, 31, 33, 45, 52 and 58.</li>
    </ul>

    <p>HPV vaccines are prophylactic: they prevent new infections but do not treat existing HPV infection or established lesions.</p>

    <h3>B. Cervical Cancer Screening</h3>

    <ul>
        <li>Screening can identify precancerous cervical changes before invasive cancer develops.</li>
        <li>Methods include HPV DNA testing, cervical cytology and visual inspection with acetic acid (VIA) in appropriate programmes.</li>
        <li>Screening intervals and starting ages vary according to national guidelines and available resources.</li>
        <li>Vaccination does not eliminate the need for cervical cancer screening.</li>
    </ul>

    <h3>C. Other Preventive Measures</h3>

    <ul>
        <li>Safer sexual practices reduce but do not completely eliminate HPV transmission.</li>
        <li>Condoms provide partial protection because uncovered skin may still transmit HPV.</li>
        <li>Health education and appropriate screening programmes are important.</li>
    </ul>

    <h2>10. Important Examination Points</h2>

    <ul>
        <li>HPV belongs to the Papillomaviridae family.</li>
        <li>It is a non-enveloped virus with circular double-stranded DNA.</li>
        <li>HPV 6 and 11 cause most anogenital warts.</li>
        <li>HPV 16 and 18 are major high-risk oncogenic types.</li>
        <li>E6 promotes degradation of p53.</li>
        <li>E7 inactivates the Rb tumour suppressor protein.</li>
        <li>Koilocytosis is a characteristic cytological finding.</li>
        <li>Persistent high-risk HPV infection is the major cause of cervical cancer.</li>
        <li>HPV vaccination prevents new infections but does not treat established disease.</li>
        <li>Cervical screening detects precancerous abnormalities.</li>
    </ul>

    <h2>11. Comparison of Low-Risk and High-Risk HPV</h2>

    <table>
        <thead>
            <tr>
                <th>Feature</th>
                <th>Low-Risk HPV</th>
                <th>High-Risk HPV</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Important types</td>
                <td>6 and 11</td>
                <td>16, 18, 31, 33, 45, 52 and 58</td>
            </tr>
            <tr>
                <td>Main association</td>
                <td>Benign warts</td>
                <td>Precancerous lesions and malignancy</td>
            </tr>
            <tr>
                <td>Genital manifestations</td>
                <td>Condylomata acuminata</td>
                <td>Cervical and other anogenital precancerous lesions</td>
            </tr>
            <tr>
                <td>Oncogenic potential</td>
                <td>Low</td>
                <td>High</td>
            </tr>
            <tr>
                <td>Cancer association</td>
                <td>Not a major cause of cervical cancer</td>
                <td>Strong association with cervical cancer</td>
            </tr>
        </tbody>
    </table>
    `,

    revision: `
    <h2>HPV — Rapid Revision Notes</h2>

    <h3>Classification and Structure</h3>
    <ul>
        <li>Family: Papillomaviridae.</li>
        <li>Non-enveloped virus.</li>
        <li>Circular double-stranded DNA genome.</li>
        <li>Icosahedral capsid.</li>
        <li>Infects skin and mucosal epithelial cells.</li>
    </ul>

    <h3>Important HPV Types</h3>
    <ul>
        <li>HPV 6 and 11: Most anogenital warts and recurrent respiratory papillomatosis.</li>
        <li>HPV 16 and 18: Major high-risk oncogenic types.</li>
        <li>Other high-risk types: 31, 33, 35, 45, 52 and 58.</li>
    </ul>

    <h3>Pathogenesis</h3>
    <ul>
        <li>Enters through small epithelial breaks.</li>
        <li>Infects basal epithelial cells.</li>
        <li>E6 promotes p53 degradation.</li>
        <li>E7 inactivates Rb.</li>
        <li>Persistent high-risk infection may lead to cancer.</li>
    </ul>

    <h3>Clinical Manifestations</h3>
    <ul>
        <li>Common skin warts.</li>
        <li>Plantar warts.</li>
        <li>Genital warts.</li>
        <li>Cervical intraepithelial neoplasia.</li>
        <li>Cervical and other anogenital cancers.</li>
        <li>Some oropharyngeal cancers.</li>
        <li>Recurrent respiratory papillomatosis.</li>
    </ul>

    <h3>Diagnosis</h3>
    <ul>
        <li>Pap smear detects abnormal cervical cells.</li>
        <li>HPV DNA testing detects high-risk viral types.</li>
        <li>Colposcopy and biopsy assess abnormal cervical lesions.</li>
        <li>Koilocytes show perinuclear halos and enlarged irregular nuclei.</li>
    </ul>

    <h3>Prevention</h3>
    <ul>
        <li>HPV vaccination.</li>
        <li>Cervical cancer screening.</li>
        <li>Safer sexual practices.</li>
        <li>Vaccines are preventive, not therapeutic.</li>
    </ul>

    <h3>High-Yield Examination Associations</h3>
    <ul>
        <li>HPV 6 and 11 = Genital warts.</li>
        <li>HPV 16 and 18 = High-risk oncogenic types.</li>
        <li>E6 = p53 degradation.</li>
        <li>E7 = Rb inactivation.</li>
        <li>Koilocytosis = HPV-associated epithelial change.</li>
        <li>Persistent high-risk HPV = Cervical cancer risk.</li>
        <li>L1 = Major capsid protein used in vaccine production.</li>
    </ul>
    `
},

{
    id: "poxviruses",
    title: "23. Poxviruses",

    detail: `
    <h2>1. Introduction and Classification</h2>

    <p>Poxviruses are large, complex DNA viruses belonging to the family Poxviridae. They cause several human diseases, including smallpox, mpox, molluscum contagiosum and orf.</p>

    <ul>
        <li><strong>Family:</strong> Poxviridae.</li>
        <li><strong>Genome:</strong> Linear double-stranded DNA.</li>
        <li><strong>Structure:</strong> Large, complex, enveloped or membrane-associated particles.</li>
        <li><strong>Shape:</strong> Typically brick-shaped or oval.</li>
        <li><strong>Replication site:</strong> Cytoplasm of infected cells.</li>
        <li><strong>Important feature:</strong> Poxviruses encode many enzymes required for their own DNA replication and transcription.</li>
    </ul>

    <h2>2. General Characteristics</h2>

    <ul>
        <li>Poxviruses are among the largest and most structurally complex animal viruses.</li>
        <li>They contain double-stranded DNA.</li>
        <li>They have a complex internal structure rather than a simple icosahedral capsid.</li>
        <li>They possess lateral bodies and a central core containing the viral genome and associated proteins.</li>
        <li>Unlike most DNA viruses, poxviruses replicate entirely in the cytoplasm.</li>
        <li>They carry enzymes needed for early viral transcription.</li>
        <li>Infected cells may show characteristic cytoplasmic inclusion bodies called Guarnieri bodies.</li>
    </ul>

    <h2>3. Important Human Poxviruses</h2>

    <h3>A. Orthopoxvirus Genus</h3>

    <ul>
        <li><strong>Variola virus:</strong> Causes smallpox. Naturally occurring smallpox was eradicated following a global vaccination programme.</li>
        <li><strong>Mpox virus:</strong> Causes mpox, a zoonotic disease that can spread between animals and humans and through close human contact.</li>
        <li><strong>Vaccinia virus:</strong> Used in historical smallpox vaccination and in certain modern vaccine preparations.</li>
        <li><strong>Cowpox virus:</strong> A zoonotic virus that can cause localized skin lesions in humans.</li>
    </ul>

    <h3>B. Molluscipoxvirus Genus</h3>

    <ul>
        <li><strong>Molluscum contagiosum virus:</strong> Causes molluscum contagiosum, a skin infection characterized by small, pearly, centrally umbilicated papules.</li>
    </ul>

    <h3>C. Parapoxvirus Genus</h3>

    <ul>
        <li><strong>Orf virus:</strong> Causes contagious ecthyma, commonly transmitted to humans through contact with infected sheep and goats.</li>
        <li><strong>Bovine papular stomatitis virus:</strong> Primarily affects cattle and can occasionally infect humans.</li>
    </ul>

    <h2>4. Replication of Poxviruses</h2>

    <p>Poxviruses are unusual among DNA viruses because they replicate in the cytoplasm rather than the nucleus.</p>

    <ol>
        <li><strong>Attachment:</strong> The virus attaches to receptors or attachment factors on the host cell surface.</li>
        <li><strong>Entry:</strong> Viral particles enter the cell through membrane fusion or endocytic pathways.</li>
        <li><strong>Early transcription:</strong> Viral enzymes carried within the particle begin transcription of early viral genes in the cytoplasm.</li>
        <li><strong>Uncoating:</strong> The viral core releases its DNA for replication.</li>
        <li><strong>DNA replication:</strong> Viral DNA is replicated in cytoplasmic structures called viral factories.</li>
        <li><strong>Late transcription and protein synthesis:</strong> Structural proteins and other viral components are produced.</li>
        <li><strong>Assembly:</strong> New viral particles are assembled in the cytoplasm.</li>
        <li><strong>Release:</strong> Mature virions are released through cell lysis or membrane-associated processes.</li>
    </ol>

    <p><strong>Examination point:</strong> Poxviruses are DNA viruses that replicate in the cytoplasm. Most other medically important DNA viruses replicate primarily in the nucleus.</p>

    <h2>5. Smallpox (Variola Virus)</h2>

    <p>Smallpox was a severe and highly contagious human disease caused by variola virus. It was declared eradicated by the World Health Organization in 1980 following successful global vaccination efforts.</p>

    <h3>Transmission</h3>

    <ul>
        <li>Primarily through respiratory droplets and aerosols during close contact.</li>
        <li>Direct contact with infectious skin lesions and body fluids.</li>
        <li>Contact with contaminated materials, such as bedding and clothing.</li>
    </ul>

    <h3>Clinical Features</h3>

    <ol>
        <li>Incubation period is commonly about 7–17 days.</li>
        <li>Sudden onset of high fever, headache, backache and severe malaise.</li>
        <li>A characteristic rash subsequently develops, initially involving the face and extremities.</li>
        <li>The rash spreads in a centrifugal distribution, with prominent involvement of the face and distal limbs.</li>
        <li>Lesions progress through macules, papules, vesicles, pustules and finally crusts.</li>
        <li>Lesions in a given body region tend to be at a similar stage of development.</li>
    </ol>

    <h3>Important Features</h3>

    <ul>
        <li>Deep-seated, firm skin lesions.</li>
        <li>Prominent involvement of palms and soles.</li>
        <li>Lesions are generally more concentrated on the face and extremities than on the trunk.</li>
        <li>Severe disease may cause scarring and blindness.</li>
    </ul>

    <p><strong>Important:</strong> Smallpox has been eradicated from natural circulation. A suspected case today would require urgent notification and investigation by public health authorities.</p>

    <h2>6. Mpox (Monkeypox)</h2>

    <p>Mpox is a zoonotic viral disease caused by mpox virus, an orthopoxvirus. It can spread from animals to humans and between humans through close physical contact.</p>

    <h3>Transmission</h3>

    <ul>
        <li>Direct contact with infectious skin or mucosal lesions.</li>
        <li>Contact with body fluids and lesion material.</li>
        <li>Close physical contact, including intimate or sexual contact.</li>
        <li>Exposure to contaminated bedding, clothing and other materials.</li>
        <li>Respiratory transmission may occur during prolonged close face-to-face contact.</li>
        <li>Animal-to-human transmission through bites, scratches or handling infected animals.</li>
    </ul>

    <h3>Clinical Manifestations</h3>

    <ul>
        <li>Fever and headache.</li>
        <li>Muscle aches and back pain.</li>
        <li>Fatigue and malaise.</li>
        <li>Lymphadenopathy, which is a useful clinical feature distinguishing mpox from some other rash illnesses.</li>
        <li>Skin and mucosal lesions that may be painful.</li>
        <li>Lesions may occur on the face, hands, feet, genital region, perianal region or oral mucosa.</li>
    </ul>

    <h3>Skin Lesion Development</h3>

    <p>Lesions commonly progress through the following stages:</p>

    <ol>
        <li>Macules.</li>
        <li>Papules.</li>
        <li>Vesicles.</li>
        <li>Pustules.</li>
        <li>Crusting and healing.</li>
    </ol>

    <p>Clinical presentations vary. Some patients develop only a few lesions, and genital or perianal lesions may occur without a widespread rash. The classical febrile prodrome is not present in every patient.</p>

    <h3>Complications</h3>

    <ul>
        <li>Secondary bacterial skin infections.</li>
        <li>Severe pain and proctitis.</li>
        <li>Ocular involvement and possible visual impairment.</li>
        <li>Pneumonia.</li>
        <li>Encephalitis and other neurological complications.</li>
        <li>Severe or disseminated disease, particularly in some immunocompromised patients.</li>
    </ul>

    <h2>7. Molluscum Contagiosum</h2>

    <p>Molluscum contagiosum is a common viral skin infection caused by molluscum contagiosum virus.</p>

    <h3>Transmission</h3>

    <ul>
        <li>Direct skin-to-skin contact.</li>
        <li>Autoinoculation through scratching or touching lesions.</li>
        <li>Contaminated objects such as towels and clothing.</li>
        <li>Sexual contact in adults when lesions occur in the genital region.</li>
    </ul>

    <h3>Clinical Features</h3>

    <ul>
        <li>Small, firm, pearly or flesh-coloured papules.</li>
        <li>Characteristic central umbilication.</li>
        <li>Commonly affects children.</li>
        <li>May affect the trunk, limbs, face and genital region.</li>
        <li>Usually painless, although inflammation and itching may occur.</li>
        <li>In immunocompromised patients, lesions may be numerous, large or persistent.</li>
    </ul>

    <h3>Diagnosis</h3>

    <p>Diagnosis is usually clinical. Histology, when required, may demonstrate characteristic large intracytoplasmic inclusion bodies called Henderson-Patterson bodies.</p>

    <h2>8. Orf Infection</h2>

    <p>Orf is a zoonotic skin infection caused by orf virus, a member of the Parapoxvirus genus.</p>

    <h3>Transmission</h3>

    <ul>
        <li>Direct contact with infected sheep and goats.</li>
        <li>Entry through small cuts or abrasions in the skin.</li>
        <li>Occupational exposure among farmers, veterinarians and animal handlers.</li>
    </ul>

    <h3>Clinical Features</h3>

    <ul>
        <li>Usually a localized lesion on the hands or fingers.</li>
        <li>Lesions may begin as papules and develop into nodules.</li>
        <li>May become ulcerated or crusted.</li>
        <li>Regional lymphadenopathy may occur.</li>
        <li>Most infections resolve spontaneously over several weeks.</li>
    </ul>

    <h2>9. Laboratory Diagnosis</h2>

    <h3>A. Polymerase Chain Reaction (PCR)</h3>

    <ul>
        <li>PCR is the preferred laboratory method for confirming suspected mpox.</li>
        <li>Samples are usually collected from skin or mucosal lesions.</li>
        <li>Lesion material is tested for mpox viral DNA.</li>
        <li>Other poxvirus infections may also be investigated using appropriate molecular tests.</li>
    </ul>

    <h3>B. Electron Microscopy</h3>

    <p>Poxviruses have a characteristic large, brick-shaped or oval morphology. Electron microscopy can demonstrate these structures, although it is not routinely used for diagnosis.</p>

    <h3>C. Histopathology</h3>

    <ul>
        <li>May demonstrate characteristic viral cytopathic changes.</li>
        <li>Guarnieri bodies are cytoplasmic inclusion bodies associated with orthopoxvirus infection.</li>
        <li>Molluscum contagiosum shows Henderson-Patterson bodies.</li>
    </ul>

    <h3>D. Specimen Collection</h3>

    <p>Appropriate specimen selection and collection are essential. For suspected mpox, lesion swabs or crust material are commonly used according to laboratory and public health guidance.</p>

    <h2>10. Treatment</h2>

    <h3>A. Smallpox</h3>

    <ul>
        <li>Smallpox is eradicated from natural circulation.</li>
        <li>Any suspected case would require emergency public health investigation and specialist management.</li>
        <li>Medical countermeasures are maintained for preparedness.</li>
    </ul>

    <h3>B. Mpox</h3>

    <ul>
        <li>Many patients recover with supportive care.</li>
        <li>Management includes pain control, hydration and treatment of secondary bacterial infections when present.</li>
        <li>Patients with severe disease or high risk of complications may require specialist assessment.</li>
        <li>Tecovirimat has been used for selected severe or high-risk orthopoxvirus infections under applicable protocols; its effectiveness for routine mpox treatment has not been established conclusively.</li>
    </ul>

    <h3>C. Molluscum Contagiosum</h3>

    <ul>
        <li>Many cases resolve spontaneously.</li>
        <li>Observation may be appropriate, especially in children.</li>
        <li>Selected cases may be treated using methods such as cryotherapy or curettage.</li>
        <li>Management should consider lesion location, symptoms and risk of scarring.</li>
    </ul>

    <h3>D. Orf</h3>

    <ul>
        <li>Usually resolves spontaneously.</li>
        <li>Keep lesions clean and covered.</li>
        <li>Prevent secondary bacterial infection.</li>
        <li>Severe or persistent lesions require clinical assessment.</li>
    </ul>

    <h2>11. Prevention</h2>

    <ul>
        <li>Hand hygiene and avoidance of direct contact with infectious lesions.</li>
        <li>Appropriate personal protective equipment when handling suspected infected animals.</li>
        <li>Isolation and infection-control measures for people with mpox according to public health guidance.</li>
        <li>Vaccination against mpox for eligible individuals according to national recommendations and risk assessment.</li>
        <li>Smallpox vaccination was historically central to eradication of smallpox.</li>
        <li>There is no routinely used vaccine for molluscum contagiosum or orf.</li>
    </ul>

    <h2>12. Comparison of Important Human Poxvirus Diseases</h2>

    <table>
        <thead>
            <tr>
                <th>Virus</th>
                <th>Disease</th>
                <th>Characteristic Feature</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Variola virus</td>
                <td>Smallpox</td>
                <td>Severe febrile illness with centrifugal rash and lesions at similar stages.</td>
            </tr>
            <tr>
                <td>Mpox virus</td>
                <td>Mpox</td>
                <td>Rash or mucosal lesions, often with lymphadenopathy.</td>
            </tr>
            <tr>
                <td>Molluscum contagiosum virus</td>
                <td>Molluscum contagiosum</td>
                <td>Pearly papules with central umbilication.</td>
            </tr>
            <tr>
                <td>Orf virus</td>
                <td>Orf</td>
                <td>Localized nodular skin lesion after sheep or goat exposure.</td>
            </tr>
            <tr>
                <td>Vaccinia virus</td>
                <td>Vaccine-associated infection</td>
                <td>Used in smallpox vaccine preparations.</td>
            </tr>
        </tbody>
    </table>

    <h2>13. Important Examination Points</h2>

    <ul>
        <li>Poxviruses are large, complex, double-stranded DNA viruses.</li>
        <li>They replicate in the cytoplasm.</li>
        <li>They are associated with Guarnieri bodies.</li>
        <li>Variola virus causes smallpox, which has been eradicated.</li>
        <li>Mpox is a zoonotic orthopoxvirus infection.</li>
        <li>Lymphadenopathy is an important clinical clue in mpox.</li>
        <li>Molluscum contagiosum produces centrally umbilicated papules.</li>
        <li>Henderson-Patterson bodies are associated with molluscum contagiosum.</li>
        <li>Orf is acquired through contact with infected sheep and goats.</li>
        <li>PCR of lesion material is the preferred diagnostic approach for mpox.</li>
    </ul>
    `,

    revision: `
    <h2>Poxviruses — Rapid Revision Notes</h2>

    <h3>Classification and Structure</h3>
    <ul>
        <li>Family: Poxviridae.</li>
        <li>Large, complex, enveloped or membrane-associated viruses.</li>
        <li>Linear double-stranded DNA genome.</li>
        <li>Brick-shaped or oval morphology.</li>
        <li>Replicate in the cytoplasm.</li>
        <li>Characteristic cytoplasmic Guarnieri bodies.</li>
    </ul>

    <h3>Important Human Poxviruses</h3>
    <ul>
        <li>Variola virus — smallpox.</li>
        <li>Mpox virus — mpox.</li>
        <li>Molluscum contagiosum virus — molluscum contagiosum.</li>
        <li>Orf virus — zoonotic skin infection.</li>
        <li>Vaccinia virus — smallpox vaccine preparations.</li>
    </ul>

    <h3>Smallpox</h3>
    <ul>
        <li>Caused by variola virus.</li>
        <li>Eradicated in 1980.</li>
        <li>Severe febrile illness followed by a centrifugal rash.</li>
        <li>Lesions tend to be at similar stages of development in the same body region.</li>
        <li>Palms and soles may be involved.</li>
    </ul>

    <h3>Mpox</h3>
    <ul>
        <li>Zoonotic orthopoxvirus infection.</li>
        <li>Transmission through close contact with infectious lesions and body fluids.</li>
        <li>May cause fever, lymphadenopathy and painful skin or mucosal lesions.</li>
        <li>PCR of lesion material is the preferred diagnostic method.</li>
        <li>Management includes supportive care and specialist-directed treatment when indicated.</li>
    </ul>

    <h3>Molluscum Contagiosum</h3>
    <ul>
        <li>Caused by molluscum contagiosum virus.</li>
        <li>Small pearly papules with central umbilication.</li>
        <li>Histology shows Henderson-Patterson bodies.</li>
        <li>Often resolves spontaneously.</li>
    </ul>

    <h3>Orf</h3>
    <ul>
        <li>Caused by orf virus.</li>
        <li>Associated with sheep and goats.</li>
        <li>Usually causes localized nodular lesions on the hands.</li>
    </ul>

    <h3>High-Yield Examination Associations</h3>
    <ul>
        <li>Poxvirus replication = Cytoplasm.</li>
        <li>Guarnieri bodies = Poxvirus infection.</li>
        <li>Variola = Smallpox.</li>
        <li>Smallpox = Eradicated disease.</li>
        <li>Mpox = Lymphadenopathy and characteristic skin lesions.</li>
        <li>Molluscum contagiosum = Umbilicated papules.</li>
        <li>Henderson-Patterson bodies = Molluscum contagiosum.</li>
        <li>Orf = Contact with infected sheep and goats.</li>
    </ul>
    `
},

{
    id: "hepatitis-viruses",
    title: "24. Hepatitis Viruses (HAV, HBV, HCV, HDV and HEV)",

    detail: `
    <h2>1. Introduction</h2>

    <p>Viral hepatitis refers to inflammation of the liver caused by viral infections. Five major hepatotropic viruses are responsible for most cases of acute and chronic viral hepatitis in humans: hepatitis A, B, C, D and E viruses.</p>

    <p>Although all five viruses affect the liver, they differ in their genetic structure, transmission routes, clinical course, potential for chronic infection, complications and prevention.</p>

    <h3>General Classification</h3>

    <table>
        <thead>
            <tr>
                <th>Virus</th>
                <th>Genome</th>
                <th>Family</th>
                <th>Envelope</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>HAV</td>
                <td>Positive-sense ssRNA</td>
                <td>Picornaviridae</td>
                <td>No</td>
            </tr>
            <tr>
                <td>HBV</td>
                <td>Partially double-stranded circular DNA</td>
                <td>Hepadnaviridae</td>
                <td>Yes</td>
            </tr>
            <tr>
                <td>HCV</td>
                <td>Positive-sense ssRNA</td>
                <td>Flaviviridae</td>
                <td>Yes</td>
            </tr>
            <tr>
                <td>HDV</td>
                <td>Circular negative-sense ssRNA</td>
                <td>Kolmioviridae</td>
                <td>Yes, using HBV surface antigen</td>
            </tr>
            <tr>
                <td>HEV</td>
                <td>Positive-sense ssRNA</td>
                <td>Hepeviridae</td>
                <td>Non-enveloped in stool; quasi-enveloped in blood</td>
            </tr>
        </tbody>
    </table>

    <h2>2. Hepatitis A Virus (HAV)</h2>

    <h3>A. Classification and Structure</h3>

    <ul>
        <li>Family: Picornaviridae.</li>
        <li>Genus: Hepatovirus.</li>
        <li>Genome: Positive-sense single-stranded RNA.</li>
        <li>Structure: Small, non-enveloped, icosahedral virus.</li>
        <li>Relatively resistant to environmental conditions and acid exposure.</li>
    </ul>

    <h3>B. Transmission</h3>

    <p>HAV is transmitted mainly through the faecal-oral route.</p>

    <ul>
        <li>Consumption of contaminated food and water.</li>
        <li>Poor sanitation and inadequate hand hygiene.</li>
        <li>Close household contact with an infected individual.</li>
        <li>Some sexual practices involving faecal-oral exposure.</li>
    </ul>

    <h3>C. Pathogenesis</h3>

    <ol>
        <li>Virus enters the body through contaminated food or water.</li>
        <li>It passes through the gastrointestinal tract and reaches the liver.</li>
        <li>HAV infects hepatocytes and replicates within them.</li>
        <li>Virus is released into bile and subsequently excreted in stool.</li>
        <li>Liver injury is largely immune-mediated rather than due to direct destruction by the virus.</li>
    </ol>

    <h3>D. Clinical Manifestations</h3>

    <ul>
        <li>Many children have asymptomatic or mild infection.</li>
        <li>Fever and malaise.</li>
        <li>Fatigue and anorexia.</li>
        <li>Nausea and vomiting.</li>
        <li>Right upper abdominal discomfort.</li>
        <li>Dark urine and pale stools.</li>
        <li>Jaundice.</li>
        <li>Hepatomegaly may occur.</li>
    </ul>

    <p>HAV causes acute infection and does not establish chronic hepatitis. Most patients recover completely, although rarely severe fulminant hepatitis can occur.</p>

    <h3>E. Laboratory Diagnosis</h3>

    <ul>
        <li><strong>Anti-HAV IgM:</strong> Indicates recent or acute infection.</li>
        <li><strong>Anti-HAV IgG:</strong> Indicates previous infection or vaccination and generally provides long-term immunity.</li>
        <li><strong>Liver function tests:</strong> ALT and AST are commonly elevated.</li>
        <li>Serum bilirubin may be increased in patients with jaundice.</li>
    </ul>

    <h3>F. Treatment and Prevention</h3>

    <ul>
        <li>There is no routine specific antiviral treatment for uncomplicated HAV.</li>
        <li>Management is supportive, including hydration and adequate nutrition.</li>
        <li>Hepatitis A vaccines are available.</li>
        <li>Improved sanitation and safe drinking water reduce transmission.</li>
        <li>Post-exposure prophylaxis may involve hepatitis A vaccine and, in selected individuals, immunoglobulin.</li>
    </ul>

    <h2>3. Hepatitis B Virus (HBV)</h2>

    <h3>A. Classification and Structure</h3>

    <ul>
        <li>Family: Hepadnaviridae.</li>
        <li>Genus: Orthohepadnavirus.</li>
        <li>Genome: Partially double-stranded circular DNA.</li>
        <li>Enveloped virus.</li>
        <li>Contains a viral DNA polymerase with reverse transcriptase activity.</li>
    </ul>

    <h3>B. Important Viral Antigens</h3>

    <ul>
        <li><strong>HBsAg:</strong> Hepatitis B surface antigen; indicates current HBV infection when present in serum.</li>
        <li><strong>HBcAg:</strong> Hepatitis B core antigen; found within infected hepatocytes and not usually detected as a free circulating antigen in serum.</li>
        <li><strong>HBeAg:</strong> A secreted viral protein associated with active viral replication and often higher infectivity.</li>
    </ul>

    <h3>C. Transmission</h3>

    <ul>
        <li>Parenteral transmission through infected blood.</li>
        <li>Sexual transmission.</li>
        <li>Perinatal transmission from an infected mother to her newborn.</li>
        <li>Sharing contaminated needles or sharp instruments.</li>
        <li>Unsafe medical or cosmetic procedures involving contaminated equipment.</li>
    </ul>

    <h3>D. Pathogenesis</h3>

    <ol>
        <li>HBV enters the bloodstream and reaches the liver.</li>
        <li>It enters hepatocytes through the NTCP receptor.</li>
        <li>Viral DNA is transported into the nucleus and converted into covalently closed circular DNA (cccDNA).</li>
        <li>cccDNA serves as a template for viral RNA transcription.</li>
        <li>Viral pregenomic RNA is reverse-transcribed into DNA during viral replication.</li>
        <li>Host immune responses against infected hepatocytes contribute substantially to liver injury.</li>
    </ol>

    <p><strong>Important:</strong> Persistence of nuclear cccDNA helps explain why HBV can remain difficult to eradicate completely.</p>

    <h3>E. Clinical Manifestations</h3>

    <ul>
        <li>Acute hepatitis, which may be asymptomatic or symptomatic.</li>
        <li>Fever, malaise, anorexia and nausea.</li>
        <li>Right upper quadrant discomfort.</li>
        <li>Jaundice and dark urine.</li>
        <li>Chronic hepatitis B.</li>
        <li>Liver cirrhosis.</li>
        <li>Hepatocellular carcinoma.</li>
        <li>Extrahepatic manifestations such as polyarteritis nodosa and glomerulonephritis.</li>
    </ul>

    <h3>F. Chronic Infection</h3>

    <p>Chronic HBV infection is defined by persistence of HBsAg for at least six months.</p>

    <p>The risk of developing chronic infection is strongly influenced by age at acquisition:</p>

    <ul>
        <li>Very high risk following perinatal infection.</li>
        <li>High risk following infection during early childhood.</li>
        <li>Much lower risk following infection during adulthood.</li>
    </ul>

    <h3>G. Serological Diagnosis</h3>

    <table>
        <thead>
            <tr>
                <th>Marker</th>
                <th>Meaning</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>HBsAg</td>
                <td>Current HBV infection.</td>
            </tr>
            <tr>
                <td>Anti-HBs</td>
                <td>Immunity following vaccination or recovery.</td>
            </tr>
            <tr>
                <td>Total anti-HBc</td>
                <td>Evidence of natural exposure to HBV, current or previous.</td>
            </tr>
            <tr>
                <td>IgM anti-HBc</td>
                <td>Usually indicates recent acute infection; may also appear during severe flares or reactivation.</td>
            </tr>
            <tr>
                <td>HBeAg</td>
                <td>Often associated with active replication and increased infectivity.</td>
            </tr>
            <tr>
                <td>Anti-HBe</td>
                <td>May indicate reduced replication, although exceptions occur.</td>
            </tr>
            <tr>
                <td>HBV DNA</td>
                <td>Measures viral replication and helps guide treatment and monitoring.</td>
            </tr>
        </tbody>
    </table>

    <h3>H. Important HBV Serological Patterns</h3>

    <table>
        <thead>
            <tr>
                <th>Clinical State</th>
                <th>HBsAg</th>
                <th>Anti-HBc</th>
                <th>Anti-HBs</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Acute infection</td>
                <td>Positive</td>
                <td>IgM positive</td>
                <td>Negative</td>
            </tr>
            <tr>
                <td>Chronic infection</td>
                <td>Positive</td>
                <td>Total positive, usually IgG</td>
                <td>Negative</td>
            </tr>
            <tr>
                <td>Resolved infection</td>
                <td>Negative</td>
                <td>Total positive</td>
                <td>Positive</td>
            </tr>
            <tr>
                <td>Vaccinated</td>
                <td>Negative</td>
                <td>Negative</td>
                <td>Positive</td>
            </tr>
            <tr>
                <td>Susceptible</td>
                <td>Negative</td>
                <td>Negative</td>
                <td>Negative</td>
            </tr>
        </tbody>
    </table>

    <h3>I. Window Period</h3>

    <p>The window period is a phase in which HBsAg has disappeared but anti-HBs has not yet become detectable.</p>

    <p>During this period, IgM anti-HBc is an important marker that supports the diagnosis of acute HBV infection.</p>

    <h3>J. Treatment</h3>

    <ul>
        <li>Many adults with uncomplicated acute HBV infection recover without specific antiviral therapy.</li>
        <li>Severe or fulminant acute hepatitis requires specialist management.</li>
        <li>Chronic HBV treatment may include tenofovir or entecavir, depending on clinical assessment and treatment guidelines.</li>
        <li>Regular monitoring is important to assess liver disease and hepatocellular carcinoma risk.</li>
    </ul>

    <h3>K. Prevention</h3>

    <ul>
        <li>Hepatitis B vaccination.</li>
        <li>Birth-dose vaccination as soon as possible after delivery, ideally within 24 hours, according to WHO recommendations.</li>
        <li>Hepatitis B immunoglobulin (HBIG) plus vaccination for newborns of HBsAg-positive mothers according to applicable protocols.</li>
        <li>Safe blood transfusion practices.</li>
        <li>Safe injection practices.</li>
        <li>Safer sexual practices.</li>
        <li>Antiviral prophylaxis during pregnancy for eligible women with high HBV DNA levels to reduce mother-to-child transmission.</li>
    </ul>

    <h2>4. Hepatitis C Virus (HCV)</h2>

    <h3>A. Classification and Structure</h3>

    <ul>
        <li>Family: Flaviviridae.</li>
        <li>Genus: Hepacivirus.</li>
        <li>Genome: Positive-sense single-stranded RNA.</li>
        <li>Enveloped virus.</li>
        <li>Shows substantial genetic variability.</li>
    </ul>

    <h3>B. Transmission</h3>

    <ul>
        <li>Primarily through exposure to infected blood.</li>
        <li>Sharing contaminated injecting equipment.</li>
        <li>Unsafe medical procedures and unscreened blood exposure.</li>
        <li>Sexual transmission is possible but generally less efficient than blood-borne transmission.</li>
        <li>Perinatal transmission may occur.</li>
    </ul>

    <h3>C. Pathogenesis</h3>

    <ol>
        <li>HCV enters the bloodstream following exposure.</li>
        <li>It infects hepatocytes and replicates in the cytoplasm.</li>
        <li>Viral genetic variability allows it to evade aspects of host immune responses.</li>
        <li>Persistent infection may lead to chronic inflammation and progressive liver fibrosis.</li>
        <li>Long-term infection may result in cirrhosis and hepatocellular carcinoma.</li>
    </ol>

    <h3>D. Clinical Manifestations</h3>

    <ul>
        <li>Acute infection is often asymptomatic.</li>
        <li>Some patients develop fatigue, nausea and jaundice.</li>
        <li>Chronic infection is common if acute infection is not cleared spontaneously.</li>
        <li>Chronic hepatitis may progress silently for years.</li>
        <li>Liver fibrosis and cirrhosis may develop.</li>
        <li>Hepatocellular carcinoma is a major long-term complication, especially in patients with cirrhosis.</li>
    </ul>

    <h3>E. Extrahepatic Manifestations</h3>

    <ul>
        <li>Mixed cryoglobulinaemia.</li>
        <li>Membranoproliferative glomerulonephritis.</li>
        <li>Porphyria cutanea tarda.</li>
        <li>Lichen planus.</li>
        <li>Some cases of B-cell non-Hodgkin lymphoma.</li>
    </ul>

    <h3>F. Laboratory Diagnosis</h3>

    <ul>
        <li><strong>Anti-HCV antibody:</strong> Indicates exposure to HCV but cannot alone distinguish current from resolved infection.</li>
        <li><strong>HCV RNA PCR:</strong> Detects current viraemia and confirms active infection.</li>
        <li><strong>HCV core antigen:</strong> May be used as an alternative marker of active infection where available.</li>
        <li>Liver function tests help assess liver injury.</li>
        <li>Fibrosis assessment helps determine the extent of liver disease.</li>
    </ul>

    <h3>G. Treatment</h3>

    <p>Direct-acting antiviral drugs (DAAs) have transformed the management of hepatitis C.</p>

    <ul>
        <li>Examples include sofosbuvir-based regimens.</li>
        <li>Glecaprevir/pibrentasvir is another commonly used pangenotypic regimen.</li>
        <li>Modern treatment can cure more than 95% of many treated populations, depending on regimen and clinical circumstances.</li>
        <li>Successful treatment is assessed by sustained virological response, commonly undetectable HCV RNA 12 weeks after treatment (SVR12).</li>
    </ul>

    <p>Unlike HBV, there is currently no licensed preventive vaccine against HCV.</p>

    <h2>5. Hepatitis D Virus (HDV)</h2>

    <h3>A. Classification and Structure</h3>

    <ul>
        <li>Family: Kolmioviridae.</li>
        <li>Genome: Small circular negative-sense single-stranded RNA.</li>
        <li>Defective virus that requires HBV surface antigen (HBsAg) to form infectious particles.</li>
        <li>Uses host-cell RNA polymerase for replication.</li>
    </ul>

    <h3>B. Transmission</h3>

    <ul>
        <li>Blood-borne transmission.</li>
        <li>Sexual transmission.</li>
        <li>Perinatal transmission is less common.</li>
        <li>Occurs only in individuals who have HBV infection.</li>
    </ul>

    <h3>C. Types of Infection</h3>

    <h4>1. Co-infection</h4>

    <p>Simultaneous infection with HBV and HDV.</p>

    <ul>
        <li>May cause severe acute hepatitis.</li>
        <li>Many patients clear both infections following recovery.</li>
        <li>Chronic HDV infection is less common than after superinfection.</li>
    </ul>

    <h4>2. Superinfection</h4>

    <p>HDV infection in a person who already has chronic HBV infection.</p>

    <ul>
        <li>May cause severe acute hepatitis.</li>
        <li>Has a high risk of progressing to chronic HDV infection.</li>
        <li>May accelerate liver fibrosis and cirrhosis.</li>
    </ul>

    <h3>D. Clinical Manifestations</h3>

    <ul>
        <li>Acute hepatitis.</li>
        <li>Severe hepatic inflammation.</li>
        <li>Chronic hepatitis in persistent infection.</li>
        <li>Rapid progression to cirrhosis in some patients.</li>
        <li>Increased risk of liver failure and hepatocellular carcinoma in advanced chronic liver disease.</li>
    </ul>

    <h3>E. Laboratory Diagnosis</h3>

    <ul>
        <li>Anti-HDV antibodies indicate exposure.</li>
        <li>HDV RNA PCR demonstrates active viral replication.</li>
        <li>HBsAg positivity is required for ongoing HDV infection.</li>
        <li>Liver function tests and fibrosis assessment help evaluate disease severity.</li>
    </ul>

    <h3>F. Treatment and Prevention</h3>

    <ul>
        <li>Pegylated interferon alfa has been used for selected patients, with variable success.</li>
        <li>Bulevirtide is an HDV entry inhibitor approved in some regions for selected patients with chronic hepatitis D.</li>
        <li>Management of coexisting HBV and advanced liver disease is important.</li>
        <li>HBV vaccination prevents HDV infection in people who are not already infected with HBV.</li>
        <li>There is no separate HDV vaccine.</li>
    </ul>

    <h2>6. Hepatitis E Virus (HEV)</h2>

    <h3>A. Classification and Structure</h3>

    <ul>
        <li>Family: Hepeviridae.</li>
        <li>Genus: Paslahepevirus.</li>
        <li>Genome: Positive-sense single-stranded RNA.</li>
        <li>Non-enveloped in stool, but may circulate in a quasi-enveloped form in blood.</li>
    </ul>

    <h3>B. Transmission</h3>

    <ul>
        <li>Faecal-oral transmission through contaminated water.</li>
        <li>Food-borne transmission from undercooked infected animal meat, particularly pork and game meat in some regions.</li>
        <li>Blood transfusion is a possible route in selected settings.</li>
        <li>Mother-to-child transmission may occur.</li>
    </ul>

    <h3>C. Clinical Manifestations</h3>

    <ul>
        <li>Many infections are asymptomatic or mild.</li>
        <li>Acute hepatitis with fever, malaise, nausea and jaundice.</li>
        <li>Dark urine and pale stools may occur.</li>
        <li>Usually self-limiting in immunocompetent individuals.</li>
        <li>Chronic HEV infection can occur in some immunocompromised patients, especially transplant recipients.</li>
    </ul>

    <h3>D. Hepatitis E in Pregnancy</h3>

    <p>HEV is particularly important in pregnancy, especially with some genotypes and in certain endemic settings.</p>

    <ul>
        <li>Severe acute hepatitis may occur.</li>
        <li>Risk of fulminant hepatic failure may be increased.</li>
        <li>Maternal and fetal complications may occur.</li>
        <li>Prompt clinical assessment is important in pregnant patients with suspected HEV infection.</li>
    </ul>

    <h3>E. Laboratory Diagnosis</h3>

    <ul>
        <li>Anti-HEV IgM supports recent infection.</li>
        <li>Anti-HEV IgG indicates previous exposure or immune response.</li>
        <li>HEV RNA PCR detects viral genetic material and is particularly useful in selected immunocompromised patients.</li>
        <li>Liver enzymes are commonly elevated during acute hepatitis.</li>
    </ul>

    <h3>F. Treatment and Prevention</h3>

    <ul>
        <li>Most acute HEV infections require supportive treatment.</li>
        <li>Chronic HEV in selected immunocompromised patients may require reduction of immunosuppression when safe and specialist-directed antiviral treatment.</li>
        <li>Ribavirin may be considered in selected chronic infections under specialist supervision.</li>
        <li>Safe drinking water and improved sanitation are essential preventive measures.</li>
        <li>An HEV vaccine has been licensed in China, but it is not widely available globally.</li>
    </ul>

    <h2>7. Comparative Summary of the Five Hepatitis Viruses</h2>

    <table>
        <thead>
            <tr>
                <th>Feature</th>
                <th>HAV</th>
                <th>HBV</th>
                <th>HCV</th>
                <th>HDV</th>
                <th>HEV</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Genome</td>
                <td>RNA</td>
                <td>DNA</td>
                <td>RNA</td>
                <td>RNA</td>
                <td>RNA</td>
            </tr>
            <tr>
                <td>Envelope</td>
                <td>No</td>
                <td>Yes</td>
                <td>Yes</td>
                <td>Yes, uses HBsAg</td>
                <td>Variable</td>
            </tr>
            <tr>
                <td>Main transmission</td>
                <td>Faecal-oral</td>
                <td>Blood, sex, perinatal</td>
                <td>Blood</td>
                <td>Blood, sex</td>
                <td>Faecal-oral, food-borne</td>
            </tr>
            <tr>
                <td>Chronic infection</td>
                <td>No</td>
                <td>Yes</td>
                <td>Yes</td>
                <td>Yes</td>
                <td>In selected patients</td>
            </tr>
            <tr>
                <td>Cirrhosis</td>
                <td>No chronic progression</td>
                <td>Yes</td>
                <td>Yes</td>
                <td>Yes</td>
                <td>Rarely, in chronic infection</td>
            </tr>
            <tr>
                <td>Vaccine</td>
                <td>Yes</td>
                <td>Yes</td>
                <td>No</td>
                <td>HBV vaccine prevents HDV</td>
                <td>Limited availability</td>
            </tr>
        </tbody>
    </table>

    <h2>8. Important Examination Associations</h2>

    <ul>
        <li>HAV: Faecal-oral transmission and acute hepatitis without chronic infection.</li>
        <li>HBV: DNA virus with reverse transcriptase activity.</li>
        <li>HBV: Associated with cirrhosis and hepatocellular carcinoma.</li>
        <li>HBV window period: IgM anti-HBc is an important marker.</li>
        <li>HCV: High likelihood of chronic infection and no licensed vaccine.</li>
        <li>HCV: Direct-acting antivirals can achieve cure in most treated patients.</li>
        <li>HDV: Requires HBsAg from HBV.</li>
        <li>HDV superinfection: Greater risk of chronic progressive liver disease.</li>
        <li>HEV: Important cause of severe hepatitis in pregnancy in certain endemic settings.</li>
        <li>HEV: Chronic infection may occur in immunocompromised patients.</li>
    </ul>
    `,

    revision: `
    <h2>Hepatitis Viruses — Rapid Revision Notes</h2>

    <h3>HAV — Hepatitis A</h3>
    <ul>
        <li>Family: Picornaviridae.</li>
        <li>Positive-sense ssRNA, non-enveloped.</li>
        <li>Faecal-oral transmission.</li>
        <li>Causes acute hepatitis only.</li>
        <li>Anti-HAV IgM = acute infection.</li>
        <li>Vaccine available.</li>
    </ul>

    <h3>HBV — Hepatitis B</h3>
    <ul>
        <li>Family: Hepadnaviridae.</li>
        <li>Partially double-stranded circular DNA.</li>
        <li>Enveloped; possesses reverse transcriptase activity.</li>
        <li>Transmission: Blood, sexual and perinatal.</li>
        <li>Can cause chronic hepatitis, cirrhosis and hepatocellular carcinoma.</li>
        <li>HBsAg = current infection.</li>
        <li>Anti-HBs = immunity.</li>
        <li>IgM anti-HBc = acute infection and important in the window period.</li>
        <li>Vaccine available.</li>
    </ul>

    <h3>HCV — Hepatitis C</h3>
    <ul>
        <li>Family: Flaviviridae.</li>
        <li>Positive-sense ssRNA, enveloped.</li>
        <li>Mainly blood-borne transmission.</li>
        <li>High risk of chronic infection.</li>
        <li>Anti-HCV = previous exposure or current infection.</li>
        <li>HCV RNA = active viraemia.</li>
        <li>DAAs can cure most treated patients.</li>
        <li>No licensed vaccine.</li>
    </ul>

    <h3>HDV — Hepatitis D</h3>
    <ul>
        <li>Family: Kolmioviridae.</li>
        <li>Circular negative-sense ssRNA.</li>
        <li>Requires HBsAg to form infectious particles.</li>
        <li>Co-infection = simultaneous HBV and HDV infection.</li>
        <li>Superinfection = HDV infection in a person with chronic HBV.</li>
        <li>Superinfection has a higher risk of chronic progressive disease.</li>
        <li>HBV vaccination prevents HDV in susceptible individuals.</li>
    </ul>

    <h3>HEV — Hepatitis E</h3>
    <ul>
        <li>Family: Hepeviridae.</li>
        <li>Positive-sense ssRNA.</li>
        <li>Faecal-oral and food-borne transmission.</li>
        <li>Important cause of severe hepatitis in pregnancy in some endemic settings.</li>
        <li>Chronic infection may occur in immunocompromised patients.</li>
        <li>Anti-HEV IgM supports recent infection.</li>
        <li>HEV RNA PCR detects viral genetic material.</li>
    </ul>

    <h3>High-Yield Comparisons</h3>
    <ul>
        <li>HAV and HEV: Mainly faecal-oral transmission.</li>
        <li>HBV, HCV and HDV: Mainly blood-borne transmission.</li>
        <li>HAV: No chronic infection.</li>
        <li>HBV, HCV and HDV: Can cause chronic infection.</li>
        <li>HDV: Cannot establish infection without HBV surface antigen.</li>
        <li>HCV: No licensed vaccine.</li>
        <li>HBV: Vaccine prevents HBV and indirectly prevents HDV.</li>
        <li>HEV: Particularly important in pregnancy and selected immunocompromised patients.</li>
    </ul>
    `
},


];


// ==========================================
// VIROLOGY MCQ QUESTION BANK
// ==========================================

const virologyQuestions = [

{
question: "Which component surrounds the viral genome?",
options: ["Capsid", "Ribosome", "Cell wall", "Mitochondrion"],
answer: 0,
explanation: "The capsid is the protein covering surrounding the viral genome."
},

{
question: "Which Baltimore group contains double-stranded RNA viruses?",
options: ["Group I", "Group II", "Group III", "Group IV"],
answer: 2,
explanation: "Group III viruses possess double-stranded RNA genomes. Rotavirus is an example."
},

{
question: "Which genome type is found in HIV?",
options: ["Double-stranded DNA", "Positive-sense RNA", "Double-stranded RNA", "Single-stranded DNA"],
answer: 1,
explanation: "HIV is a retrovirus with a positive-sense single-stranded RNA genome."
},

{
question: "Which enzyme converts retroviral RNA into DNA?",
options: ["Integrase", "Reverse transcriptase", "Protease", "Neuraminidase"],
answer: 1,
explanation: "Reverse transcriptase synthesizes DNA using the viral RNA template."
},

{
question: "Which virus is associated with antigenic shift?",
options: ["Influenza A", "HSV-1", "Rabies virus", "HPV"],
answer: 0,
explanation: "Influenza A can undergo antigenic shift through reassortment of genome segments."
},

{
question: "Which virus replicates primarily in the cytoplasm despite being a DNA virus?",
options: ["Adenovirus", "Herpesvirus", "Poxvirus", "Parvovirus B19"],
answer: 2,
explanation: "Poxviruses carry much of the machinery required for DNA replication and transcription in the cytoplasm."
},

{
question: "Which viral protein is the HIV capsid protein?",
options: ["gp120", "gp41", "p24", "p17"],
answer: 2,
explanation: "p24 is the HIV capsid protein."
},

{
question: "Which cell is the major target of HIV?",
options: ["Red blood cell", "CD4 T lymphocyte", "Platelet", "Mature erythrocyte"],
answer: 1,
explanation: "HIV primarily infects CD4-positive T lymphocytes."
},

{
question: "Which hepatitis virus requires HBV for its life cycle?",
options: ["HAV", "HCV", "HDV", "HEV"],
answer: 2,
explanation: "Hepatitis D virus requires hepatitis B surface antigen."
},

{
question: "Which hepatitis virus is transmitted mainly through the faecal-oral route?",
options: ["HAV", "HBV", "HCV", "HDV"],
answer: 0,
explanation: "Hepatitis A is mainly transmitted by the faecal-oral route."
},

{
question: "Which marker commonly indicates current HBV infection?",
options: ["Anti-HBs", "HBsAg", "Anti-HAV IgG", "Anti-HCV"],
answer: 1,
explanation: "HBsAg is a marker of current HBV infection, although interpretation requires the full serological pattern."
},

{
question: "Which virus is associated with infectious mononucleosis?",
options: ["EBV", "Poliovirus", "Rotavirus", "Rabies virus"],
answer: 0,
explanation: "Epstein-Barr virus is the classic cause of infectious mononucleosis."
},

{
question: "Which herpesvirus causes chickenpox and shingles?",
options: ["HSV-1", "CMV", "VZV", "EBV"],
answer: 2,
explanation: "Varicella-zoster virus causes primary varicella and reactivation as herpes zoster."
},

{
question: "Which virus is strongly associated with cervical cancer?",
options: ["HPV", "RSV", "HAV", "Rotavirus"],
answer: 0,
explanation: "Persistent infection with high-risk HPV types, especially HPV 16 and 18, is strongly associated with cervical cancer."
},

{
question: "Which virus causes bronchiolitis particularly in infants?",
options: ["RSV", "EBV", "HAV", "Rabies virus"],
answer: 0,
explanation: "Respiratory syncytial virus is a major cause of infant bronchiolitis."
},

{
question: "Which enzyme is targeted by oseltamivir?",
options: ["Reverse transcriptase", "Neuraminidase", "Integrase", "Protease"],
answer: 1,
explanation: "Oseltamivir inhibits influenza neuraminidase."
},

{
question: "Which virus is associated with a bullet-shaped morphology?",
options: ["Rabies virus", "Adenovirus", "Parvovirus", "Rotavirus"],
answer: 0,
explanation: "Rabies virus is characteristically bullet-shaped."
},

{
question: "Which virus is transmitted by Aedes mosquitoes and can cause severe joint pain?",
options: ["Chikungunya", "EBV", "CMV", "Poliovirus"],
answer: 0,
explanation: "Chikungunya commonly causes fever and severe arthralgia."
},

{
question: "Which laboratory method directly detects viral nucleic acid?",
options: ["PCR", "Gram staining", "KOH preparation", "Ziehl-Neelsen staining"],
answer: 0,
explanation: "PCR and related nucleic acid amplification tests detect viral genetic material."
},

{
question: "Which virus causes progressive multifocal leukoencephalopathy?",
options: ["JC virus", "HAV", "Influenza A", "VZV"],
answer: 0,
explanation: "JC virus can cause progressive multifocal leukoencephalopathy, especially in immunocompromised individuals."
},

{
question: "Which vaccine also protects against hepatitis D?",
options: ["Hepatitis A vaccine", "Hepatitis B vaccine", "Influenza vaccine", "HPV vaccine"],
answer: 1,
explanation: "HDV requires HBV, so preventing HBV infection also prevents HDV infection."
},

{
question: "Which virus is an important cause of congenital infection?",
options: ["CMV", "Rhinovirus only", "Norovirus only", "Poliovirus only"],
answer: 0,
explanation: "Cytomegalovirus is a major cause of congenital viral infection."
},

{
question: "Which virus has a segmented double-stranded RNA genome?",
options: ["Rotavirus", "HIV", "Rabies virus", "Dengue virus"],
answer: 0,
explanation: "Rotavirus belongs to Reoviridae and possesses a segmented double-stranded RNA genome."
},

{
question: "What is the principal purpose of the HIV viral load test?",
options: ["Measure viral replication", "Measure haemoglobin", "Identify blood group", "Measure platelet count"],
answer: 0,
explanation: "HIV viral load quantifies circulating viral RNA and is used to monitor treatment response."
},

{
question: "Which rabies intervention is essential after a potentially infectious animal bite?",
options: [
"Wait for symptoms",
"Immediate wound washing and urgent PEP assessment",
"Antibiotics alone",
"Routine vaccination after one year"
],
answer: 1,
explanation: "Immediate wound washing and urgent assessment for rabies post-exposure prophylaxis are essential."
}

];
