/* =====================================================
   Computer Science & Engineering - Interactive Script
   Pages using this file: faculty.html, map.html
===================================================== */

/* Faculty Data (Normalized - all strings, no arrays) */
const facultyList = [
  {
    id: 1,
    name: "Dr. Niranjan N. Chiplunkar",
    designation: "Principal",
    specialization: "CAD for VLSI, VLSI/ASIC optimization, Distributed Computing",
    contact: "principal_nmamit@nitte.edu.in",
    image: "chipu.png",
    mapImages:"apj.jpeg",
    achievements: "Guided 42 BE projects and 17 M.Tech projects; extensive national & international publications; reviewer and program chair roles.",
    location: "APJ administrative block ground floor",
    qualification: "Ph.D.",
    details: {
      qualifications: [
        "B.E. in E&C - NIE, Mysore (1986)",
        "M.Tech in CSE - MIT, Manipal (1990)",
        "Ph.D in CSE - University of Mysore (2002)"
      ],
      experience: [
        "Lecturer - Manipal Institute of Technology (6 years)",
        "Reader - Manipal Institute of Technology (3 years)",
        "Professor in NMAMIT",
        "Professor & Head of CSE and Dean (Academics)",
        "Principal - NMAMIT from 2012"
      ],
      interests: [
        "Algorithm design for VLSI CAD",
        "Multi-core architecture and program optimization",
        "Ad-hoc networks",
        "E-learning",
        "Advanced microprocessors"
      ],
      professionalMemberships: [
        "Life Member of ISTE (LM816)",
        "Senior Member IEEE (01492834)",
        "Senior Member CSI (F8000642)",
        "Fellow of IE (India)"
      ],
      publications: [
        "Dr. Niranjan Chiplunkar and Srinivas Pai: 'Use of Videos to facilitate effective learning in technical Institute: An Institutional Perspective' (Abstracts of Technical Papers, Indian Technology Congress 2016).",
        "Raju K., Niranjan Chiplunkar, Sahana Karanth: 'Multithreaded implementation of Data Intensive Applications with Overlapped I/O and Computation', PARCOMPTECH India 2015.",
        "Srinivas Pai and Niranjan Chiplunkar: 'Understanding the influence of faculty research on student's learning and performance' (ISTE National Convention 2014).",
        "Yuvaraju & Niranjan Chiplunkar: 'Security issues in wireless Data Connectivity for the Library Information system' (National Seminar, NMAMIT 2008).",
        "Ashok Kumar & Niranjan Chiplunkar: 'Auction based Detailed router for 3D FPGA' (multiple conferences 2005-2008).",
        "Many other national and international conference and journal publications spanning VLSI, CAD, distributed computing, security and e-learning.",
        "Ashok Kumar, Ahmed Shafiq, Niranjan N. Chiplunkar, 'Auction based detailed router for 3D FPGAs', National Conference for PG & PhD Scholars -PGFEST2006, NMAMIT, Nitte 28-29 April 2006. 22pp.",

         "Yuvaraju B.N. & Niranjan N.Chiplunkar 'Securing Mobile Adhoc Networks with Bioinformatics', Proceedings of Asian conference on Intelligent Systems and Networks AISN 2006, Jagadhri, Haryana, 24-25 February 2006, Paper ID: AISN/CAT/101/94",

    "Yuvaraju B.N & Niranjan N. Chiplunkar, 'Security in Manets using Bioinformatics' State Level Symposium on 'Recent Trends in Biotechnology', NMAMIT, Nitte 15-16 September 2005 'Parichay'. 9pp.",

"Srinivas Pai, Niranjan N. Chiplunkar, 'Role of information technology in enhancing the effectiveness of continuing education' 36th ISTE Annual Convention and National Seminar, 14-16 December 2006, Bannari Amman Inst. Of Tech., Satyamangala, T.N., India. 28pp.",

"Ashok Kumar & Niranjan Chiplunkar, 'Auction Based Detailed Router for 3D FPGA', PGFEST'05, NMAMIT, Nitte, April 2005",

"Niranjan N. Chiplunkar, 'Distributed computing and JAVA', Proc. Of National Conference on Distributed Computing, NCDC-2004, NMAMIT, Nitte. 183-187pp.",

"Ganapathi Hegde and Niranjan N. Chiplunkar, 'Application and Management of reconfigurable computing using operating systems', Proc. Of National Conference on Distributed Computing, NCDC-2004, NMAMIT, Nitte. 168-173pp.",
"Ashok Kumar, Niranjan N. Chiplunkar, and Ganapathi Hegde, 'Distributed Computing in VLSI', Proc. Of National Conference on 'Control, Communication and Information Systems: Volume II', 23-24 January 2004, Farmagudi, Goa. 20-24pp.",

"Ganapathi Hegde and Niranjan N. Chiplunkar, 'High level partitioning with synthesis for Multi-FPGA systems', Proc. Of National Conference on 'Control, Communication and Information Systems: Volume II', 23-24 January 2004, Farmagudi, Goa. 9-13pp.",

"Niranjan N. Chiplunkar, 'RMI and CORBA -a framework for Distributed Computing application Development', Proc. Of National Conference on 'Control, Communication and Information Systems: Volume II', 23-24 January 2004, Farmagudi, Goa.1-5pp.",

"Nagesh H.R., K. Chandrashekharan, and Niranjan N. Chiplunkar, 'Design Implementation and analysis of Group communication using key graphs', Proc. Of National conf. on 'Recent Trends in Network Technology', 13-15 December 2003, Karpagam Engg. College, Coimbatore.",

"Ashok Kumar & Niranjan Chiplunkar, 'Low Power FPGAs', PGFEST'03, NMAMIT, Nitte, 25-26 July 2003",

"Ganapathi Hegde & Niranjan N. Chiplunkar, 'Multi FPGA system and its applications', Proc. Of PGFEST 2003, 25-26 July 2003, NMAMIT, Nitte. 35pp.",

"Niranjan N. Chiplunkar, 'E-Learning:Use of IT in Teaching Learning Process', Proceedings of 32nd National Convention of ISTE, 27-29 December 2002. 62-63pp.",

"Niranjan N. Chiplunkar, 'Review of Spatial DataBases', Proc. Of National Conference on Recent Trends in DBMS, concepts & Practice, Nitte, India, March 2002. 209-216pp.",

"Niranjan N. Chiplunkar, Manoj V.N. & Manjaiya, 'Design of High speed RSA cryptor Chip', Abstract Of National Conf. On Signals, systems and Security, PSG Tech., Coimbatore, India, March 2002. 32pp.",

"Niranjan N. Chiplunkar, Manoj V.N. & Manjaiya, 'Application of Chinese Remainder Theorem in designing a High sped RSA crypto chip', Proc. Of 2nd National Conference on Advanced Computing, PSG Tech, Coimbatore, India, Feb. 2002. 37-46pp.",

"Niranjan N. Chiplunkar & Manoj V.N, 'Computational Aspects of certain Placement and Routing algorithms of VLSI system', Proc. Of 2nd National Conference on Advanced Computing, PSG Tech, Coimbatore, India, Feb. 2002. 51-55pp.",

"Niranjan N. Chiplunkar & Chitrasena Bhat, 'Algorithm for Area Optimization in LookupTable based FPGA Technology mapping', Proc. Of annual CSI convention, New Delhi, Sept. 1998. 149-155pp.",

"Niranjan N. Chiplunkar, 'Technology mapping in FPGAs', Proc. Of National Conference on IT for 21st Century, Surathkal, India, 19-21 December 1996. 32-38pp.",

"Niranjan N. Chiplunkar, 'Layout Compaction of VLSI circuits -an overview', MIT Technical Review journal, Manipal, vol. 4 December 1996. 58-64pp.",

"Niranjan N. Chiplunkar, 'CAD for VLSI design', CSI Communications Magazine, June 1993. 11-14pp.",


"Srinivasa Pai.P, Subrahmanya Bhat K., Shrinivasa Rao B R., & Niranjan N Chiplunkar, 'Effective Research for Improving the Quality of Technical Education: Some Issues and Concerns', Souvenir of 42nd ISTE National Convention 2012, Anurag Group of Institutions, Hyderabad, 18-20 December 2012.",

"Luibaiba Muhammad Kunhi, Raju K, Niranjan Chiplunkar 'Performance Analysis of Protein Structure Clustering Techniques and CUDA implementation of RMSD Computation' 978-1-5090-1623-5/16 2016 IEEE Conference on Distributed Computing, VLSI, Electrical Circuits and Robotics (DISCOVER), 13-14 August 2016, Published in IEEE Xplore Digital Library.",


"Performance analysis of AODV and OLSR against routing attacks on random topologies in MANETS International Journal of Communication Networks and Distributed Systems under review",
 "Energy Efficient Routing Solution EERS for Wireless Body Sensor Network Considering Critical Situations Asian Journal of Information Technology Medwells Publications 2017 Volume 16 Issue 1 Page 82-87 DOI 10.3923/ajit.2017.82.87",
  "Cryptographic Mechanism to Transfer Secret Information Prasanna Kumar H.R Niranjan N Chiplunkar International Journal of Electrical Engineering and Informatics IJEEI communicated on 6 April 2017 under review", 
  "A Study of Natural Language Processing Based Algorithms for Text Summarization International Journal of Innovative Research in Science Engineering and Technology ISSN 2347-6710 Vol 5 Issue 11 2016 pp 304-308", 
  "Providing High Security and Recovering Good Quality Image using Visual Cryptographic Technique Prasanna Kumar H.R Niranjan N Chiplunkar IOSR Journal of Computer Engineering IOSR-JCE Volume 18 Issue 5 Ver VI pp 19-23 2016", 
  "Framework of Security Mechanisms for Monitoring Adaptive Distributed Systems IOSR Journal of Computer Engineering IOSR-JCE e-ISSN 2278-0661 p-ISSN 2278-8727 Volume 18 Issue 4 Ver I Jul-Aug 2016 pp 25-36", 
  "Framework of Security Mechanisms for Monitoring Adaptive Distributed Systems International Journal of Electronics and Information Engineering IJEIE Manuscript Id IJNS-2016-05-20-1 under review",
   "A Template Based Algorithm for Automatic Summarization and Dialogue Management for Text Documents International Journal of Research in Engineering and Technology ISSN 2321-7308 Vol 4 Issue 11 2015 pp 334-340",
    "Rule-Knowledge Based Algorithm for Event Extraction International Journal of Advanced Research in Computer and Communication Engineering ISSN 2319-5940 Vol 4 Issue 1 2015 pp 79-85", 
    "Design and Implementation of RiCoBiT A Structured and Scalable Architecture for Network on Chip Based Systems International Journal of Computing and Digital Systems ISSN 2210-142X Vol 4 No 1 January 2015 [http://dx.doi.org/10.12785/ijcds/040107](http://dx.doi.org/10.12785/ijcds/040107)", 
    "Image Transfer Using Visual Cryptography and Symmetric Cryptography Method Prasanna Kumar H.R Niranjan N Chiplunkar International Journal of Advanced Information Science and Technology IJAIST Vol 40 No 40 pp 116-119 2015",
    
"Methods for Providing High Security to Transfer Secret Image Prasanna Kumar H.R Niranjan N Chiplunkar International Journal of Scientific and Engineering Research IJSER Volume 6 Issue 12 pp 146-149 2015",
 "Implementation of Customized Network Monitoring Tool and Security Framework Monitoring System Manjunath Kothari Sunil Manohar Dasharathi Niranjan Chiplunkar International Journal IJCET Volume 5 Issue 9 September 2014 pp 37-49",
  "A study of Behavior and Performance Analysis of Wormhole Attack in Mobile Ad-Hoc Networks Karthik Pai B H Nagesh H R Niranjan N Chiplunkar International Journal of Innovative Research in Computer and Communication Engineering IJIRCCE ISSN 2320-9801 Online ISSN 2320-9798 Print Vol 2 Issue 4 April 2014", 
  "Combined Operation of Secret Image Fusion DCT based Compression and Visual Cryptography based Encryption Prasanna Kumar H.R Niranjan N Chiplunkar Archana R Priyadarshini International Journal of Computer Applications IJCA Number 6 ISBN 973-93-80884-04-3 pp 16-21 2014",
   "Multi Level Encryption Scheme for Transferring Secret Image Prasanna Kumar H.R Niranjan N Chiplunkar International Journal on Recent and Innovation Trends in Computing and Communication IJRITCC Volume 2 Issue 8 pp 2294-2298 2014",
    "Implementation of Customized Monitoring Tool for Adaptive Distributed Systems Manjunath Kotari Niranjan N Chiplunkar Nagesh H R International Journal of Computer Applications IJCA 2014 ISSN 0975-0887 pp 20-24",
     "Monitoring and its impacts over Distributed Systems and possible solutions Manjunath Kotari Niranjan N Chiplunkar Nagesh H R IJCSMC International Journal of Computer Science and Mobile Computing June 2013 Vol 02 Issue 06 ISSN 2320-088X pages 170-175",
      "Design and Implementation of a Network on Chip based Simulator A performance Study Sanju V Koushika C Sharmili R Niranjan Chiplunkar M Khalid Inderscience International Journal accepted for publication", 
      "Survey on the issues of Digital Video Watermarking for Mobile Devices Venugopal Saroja Devi Niranjan N Chiplunkar International Journal for Electro Computational World Knowledge Interface Vol 1 Issue 4 Dec 2011 ISSN 2249-541X",
       "Enhancing the Performance of Nodes in Ad-hoc Networks using Mobile Relay Yuvaraju B.N Niranjan Chiplunkar International Journal of Computer Science and Communications IJCSC Vol 1 No 2 July-December 2010 pp 65-70", 
       "Sequential and Simultaneous Router for 3D FPGA Ashok Kumar Niranjan Chiplunkar Goverdhan Hegde IJCSNS International Journal of Computer Science and Network Security Vol 9 No 2 Feb 2009 pp 258-263",
        "Detailed Router for 3D FPGA using Prioritized Auction Based Algorithm Ashok Kumar Niranjan Chiplunkar Goverdhan Hegde International Journal of Computer Science and Knowledge Engineering IJCSKE Vol 3 No 1 Jan-June 2009 pp 97-100",
         "A Trusted Ubiquitous Healthcare Monitoring System for Hospital Environment Durga Prasad Niranjan N Chiplunkar K Prabhakar Nayak International Journal of Mobile Computing and Multimedia Communication IJMCMC IGI Global Volume 8 Issue 2 Article 2"



      ],
      patentsAndOthers: [
        "Applied for Indian Patent (application no.: 428/CHE/2008)",
        "Applied for US Provisional Patent (Application No: 61/395,480 dated 14/5/2010)",
        "Set up Computer Graphics Laboratory at MIT Manipal (1988)",
        "Set up Data Mining Laboratory at NMAMIT (Jan 2006)",
        "Chair of Organizing Committee, National Conference on Ubiquitous & Pervasive Computing, NMAMIT Nitte India 24-25 January 2007",
         "So far guided 42 BE level projects and 17 M.Tech level projects", 
         "President of Rotary Club of Nitte during 2006-07", 
         "Consultant for a Patent Search organization EntellectLLP.com", 
         "Applied for an Indian Patent application no. 428/CHE/2008", 
         "Applied for US Provisional Patent April 2010 for research on New Architecture for Network on Chip NoC systems Application Number 61/395,480 dated 14/5/2010",
          "Received AICTE travel grant for attending a conference at Shanghai China",
           "Was Chairman of BOE Computer Science Mangalore University 1997-98 and member of BOE Computer Science VTU Belgaum 2004-05 BOS and BOE Chairman of NMAMIT Nitte for Computer Science UG and PG programs under Autonomous Scheme", 
           "Board of Studies member of Computer Science at MIT Manipal University NMIT Bangalore SDMCE Dharwad BVBCE Hubli Dr.AIT Bangalore and St.Aloysius College Mangalore during 2007-08",
            "Governing Council Member of St.John Engg College Bangalore Academic Council Member of Dr.AIT Bangalore from 2013", 
            "President of Hockey India Udupi from July 2014",
             "Program Chair of 2016 IEEE Distributed Computing VLSI Electrical Circuits and Robotics DISCOVER Conference 13-14 August 2016 NITK Surathkal"
      ]
    }
  },
  {
    id: 2,
    name: "Dr. Jyothi Shetty",
    designation: "Professor & Head",
    specialization: "Artificial Intelligence, Machine Learning, Cloud Service Composition",
    contact: "jyothi_shetty@nitte.edu.in",
    image: "jyothi.jpeg",
    mapImages:"apj.jpeg",

    achievements: "Head of CSE; multiple international conferences and journal publications; SCOPUS author ID and active research in AI/ML and cloud services.",
    location: "APJ block left side of lift right side 0f csl03 dept of cse java and cgi lab right of it",
    qualification: "Ph.D.",
    details: {
      qualifications: [
        "B.E. - NMAM Institute of Technology, Nitte (1997)",
        "M.Tech - NITK, Surathkal (2003)",
        "Ph.D. - VTU, Belagavi (2017)"
      ],
      experience: [
        "1997-2011: NMAM Institute of Technology, Nitte",
        "2011-2016: Srinivas School of Engineering, Mukka",
        "2016-present: NMAMIT, Nitte"
      ],
      interests: [
        "Artificial Intelligence",
        "Machine Learning",
        "Cloud service ranking and QoS-driven selection",
        "Image processing and medical imaging applications"
      ],
      professionalMemberships: [
        "Life Member of ISTE"
      ],
      publications: [
        "Survey on e-healthcare system (National Conference, 2015)",
        "Multiple international conference papers including DeepText (ICESC 2024), Malicious PE File Detection (COSMIC 2024), Real-time translation of sign language (ICCMC 2023).",
        "Journal articles: 'Global and local optimisation-based hybrid approach for cloud service composition' (IJCSE 2018), 'QoS based cloud service selection' (Indian Journal of Science and Technology 2016), and others.",
        "Book chapters and Springer proceedings contributions (2013-2019).",
        "DeepText: Pioneering the Future of Text Classification with Innovative Deep Learning Techniques, 2024 5th International Conference on Electronics and Sustainable Communication Systems ICESC IEEE 2024",
        "Malicious PE File Detection Using Machine Learning An Analysis of Header Features 2024 International Conference on Computing Semiconductor Mechatronics Intelligent Systems and Communications COSMIC IEEE 2024", 
        "Real-time translation of sign language for speech impaired 2023 7th International Conference on Computing Methodologies and Communication ICCMC IEEE 2023",
        "Generation of structured query language from natural language using recurrent neural networks Inventive Communication and Computational Technologies Proceedings of ICICCT 2021 Springer Nature 2022",
        "Study on different region-based object detection models applied to live video stream and images using deep learning International Conference on ISMAC in Computational Vision and Bio-Engineering Springer International Publishing 2018", 
        "Jyothi Shetty Demian Antony D'mello Quality of service driven cloud service ranking and selection algorithm using REMBRANDT approach IEEE ICSTM ISBN 978-1-4799-9854-8 held at Veltech University Chennai 2015", 
        "Jyothi Shetty Demian Antony D'mello An XML based data representation model to discover infrastructure services IEEE ICSTM ISBN 978-1-4799-9854-8 held at Veltech University Chennai 2015", 
        "Gangadhar Jyothi Shetty Telemedical service based on cloud computing technology International conference on latest trends in Engg and technology in global R and D sector held at Shree Rgeshwar Institute of Engg and Info Technology Shiroda Goa March 2015",
        "Jyothi Shetty Demian Antony D'mello Qos driven cloud service selection techniques ICRTET-2014 ISBN 978-93-5107-220-1 held at SNJBS college of Engg Chandwad Nasik Computer Engineering and Information Technology Vol 2 chapter 14 Elsevier Science and Technology 2014", 
        "Kavya P W Jyothi Shetty A Survey on edge detection technique for traffic Light control system ISRASE ISBN 978-93-83083-89-3 held at Bangaluru October 2014",         
        "Chandrakala Jyothi Shetty Survey on models to investigate data centre performance in cloud computing infrastructure ISRASE ISBN 978-93-83083-89-3 held at Bangaluru October 2014", 
        "Mithun Naik Jyothi Shetty Cloud service ranking ISRASE ISBN 978-93-83083-89-3 held at Bangaluru October 2014",
        "Jyothi Shetty Demian Antony D'mello Repository design strategies and discovery techniques for cloud computing IEEE ICGCE-2013 ISBN 978-1-4673-6125-5 Held at RMD Engineering College Tamilnadu 2013",          
        "TK Shivaprasad Jyothi Shetty Sentiment analysis of product reviews A review 2017 IEEE International Conference on Inventive Communication and Computational Technologies ICICCT 2017",
        "Jyothi Shetty Demian Antony D'Mello Global and Local Optimization based Hybrid Approach for Cloud Service Composition International Journal of Computational Science and Engineering InderScience publishers In press 2016", 
        "Jyothi Shetty Demian Antony D'Mello QoS based cloud service selection to handle large volume of Concurrent requests Indian Journal of Science and Technology 9 48 2016",
        "Gangadar Jyothi Shetty Review on patient self controllable and multilevel privacy preserving cooperative authentication in distributed M-healthcare in cloud computing system IJATMAS Page 67-74 Vol 1 issue 4 ISSN 2349-3224 Sept 2014", 
        "Kavya P W Jyothi Shetty Traffic Light Control System using Image processing IJIRCCE Vol 2 Special issue 5 October 2014 ISSN online 2320-980 ISSN print 2320-9798"
      ],
      projectsGuided: ["Ph.D. projects: 04"],
      subjectsTeaching: [
        "Data Structures",
        "Design and Analysis of Algorithms",
        "Operating Systems",
        "DBMS",
        "Compiler Design",
        "Theory of Computation",
        "Machine Learning",
        "Computer Graphics"
      ]
    }
  },
  {
    id: 3,
    name: "Mr. Akhilraj V. Gadagkar",
    designation: "Assistant Professor Gd-II",
    specialization: "Underwater Acoustic Sensor Networks, Wireless Sensor Networks, Mobile Adhoc Networks",
    contact: "akhilraj.gadagkar@nitte.edu.in",
    image: "akhil.jpeg",
          mapImages:"apj.jpeg",

    achievements: "Qualified in SET for Assistant Professor and Research Fellow; Best Paper Awards at national conferences; 4 Published Patents.",
    location: "APJ block 5th floor",

    qualification: "M.Tech",
    details: {
      joiningDate: "01-07-2023",
      qualifications: [
        "B.E. in CS&E - Bapuji Institute of Engineering and Technology, Davanagere (VTU), 2010",
        "M.Tech in CS&E - University B.D.T College of Engineering, Davanagere (VTU), 2013",
        "Ph.D. - Pursuing"
      ],
      experience: [
        "Assistant Professor, Srinivas University Institute of Engineering and Technology, Mukka (2022–2023)",
        "Research Associate, National Institute of Technology Karnataka, Surathkal (2019–2022)",
        "Assistant Professor, Srinivas School of Engineering, Mukka (2013–2019)",
        "Lecturer, Government Polytechnic, Harihar (2010–2011)"
      ],
      interests: [
        "Underwater Acoustic Sensor Networks",
        "Wireless Sensor Networks",
        "Mobile Adhoc Networks"
      ],
      awards: [
        "Qualified in SET for Assistant Professor and Research Fellow",
        "Best Paper Award at Fifth National Conference on Multimedia Technology and Communication System (NCMTCS-2019), Malnad College of Engineering, Hassan",
        "Best Paper Award at 2nd National Conference on Emerging Trends and Advances in Information Technology (NCETAIT-2017), Adichunchanagiri Institute of Technology, Chikkamagaluru"
      ],
      patents: [
        "4 Published Patents"
      ],
      publications: [
        "Presented paper titled 'Reliability Index Based AODV Protocol for Prevention of Blackhole Attack in MANETs' at Fifth National Conference on Multimedia Technology and Communication System (NCMTCS-2019) and secured Best Paper Award held at Malnad College of Engineering, Hassan, 10th and 11th May 2019",
        "Presented paper titled 'Computer Aided Diagnosis and Identification of Malarial Parasite with HSV Color Space using Blood Images' at 2nd National Conference on Emerging Trends and Advances in Information Technology (NCETAIT-2017) and secured Best Paper Award held at Adichunchanagiri Institute of Technology, Chikkamagaluru, Karnataka, India",
        "Co-authored paper titled 'Reliable Data Transmission to attain QOS Using Multipath Routing in MANET' in the National Conference on Advancements in Information Technology (NCAIT) held at JSS Academy of Technical Education, Bengaluru on 10th and 11th April 2019",
        "Co-authored paper titled 'Performance Analysis of Congestion Control Variants of TCP with Different Reactive Protocols in MANET' in the International Conference on Chip, Circuitry, Current, Coding, Combustion and Composites held at Sairam College of Engineering, Bengaluru on 28th November 2018",
        "Co-authored paper titled 'Implementation of PET and MRI Brain Image Fusion using DWT and AHE' in the National Conference on Emerging Trends in Science and Engineering (NCETSE-2018), held at SMVITM, Bantakal, Udupi, Karnataka India, on 27th and 28th April 2018. Also published in International Journal of Scientific & Engineering Research, Volume 9, Issue 5, May 2018, ISSN 2229-5518",
        "Presented paper titled 'A study based on different protocols to enhance security for data dissemination in WSNs' in the National Conference on Security, Privacy and Analytics [SPA]-2018 at R.V. College of Engineering, Bengaluru. Also published in Coimbatore Institute of Information Technology (CiiT) International Journal, Volume 10, Issue 5, May 2018, ISSN 0974-9616",
        "Presented paper titled 'Enhanced Efficient Congestion Control Mechanism for Real Time Traffic to Attain QoS in MANETs' in the National Conference on Security, Privacy and Analytics [SPA]-2018 at R.V. College of Engineering, Bengaluru, on 4th and 5th May 2018",
        "Akhilraj V. Gadagkar, Shreya Kotian, Silvia D'souza, 'A Review on Different Techniques for Medical Image Fusion', International Journal Of Recent Trends In Engineering & Research, Volume 3, Issue 11, November 2017, ISSN 2455-1457",
        "Akhilraj V. Gadagkar, Rakshitha, Rashmi Laxman Gavadi, 'Comparison of Different Methods for Medical Image Fusion', International Research Journal of Engineering and Technology (IRJET), Volume 4, Issue 11, November 2017",
        "Akhilraj V. Gadagkar, 'Review on Different Segmentation Techniques for Lung Cancer CT Images', International Journal of Recent Trends In Engineering & Research, Volume 4, Issue 1, January 2018",
        "Deeksha Kotian, Shibani Shetty, Shifana Begum, Akhilraj V. Gadagkar, 'A Comparative study of TCP variants in MANET', International Journal of Recent Trends in Engineering & Research (IJRTER), Volume 05, Issue 02, February 2019, ISSN 2455-1457",
        "Deeksha Kotian, Shibani Shetty, Shifana Begum, Akhilraj V. Gadagkar, 'Analysis of Various TCP Variants over MANET Routing Protocols', International Research Journal of Engineering and Technology (IRJET), Volume 06, Issue 02, February 2019, e-ISSN 2395-0056, p-ISSN 2395-0072",
        "Pooja J Kotian, P Vaishnavi, Shifana Begum, Akhilraj V. Gadagkar, 'A Review on Data Traffic In Real Time for MANETS', International Journal of Recent Trends in Engineering & Research (IJRTER), Volume 03, Issue 11, November 2017, ISSN 2455-1457"
      ],
      subjectsTeaching: [
        "Microprocessor and Embedded Systems",
        "Front End Web Development",
        "Java and Spring Framework Laboratory"
      ],
      departmentalResponsibilities: [
        "Java and Spring Framework Lab Course Coordinator"
      ],
      professionalProfiles: [
        "ORCID: 0000-0001-5966-9735",
        "Scopus Author ID: 57204403364",
        "Google Scholar: https://scholar.google.com/citations?hl=en&user=U0Zm6OcAAAAJ",
        "ResearchGate: https://www.researchgate.net/profile/Akhilraj-Gadagkar?ev=prf_overview"
      ]
    }
  },
  {
    id: 4,
    name: "Dr. Shashank Shetty",
    designation: "Associate Professor",
    specialization: "AI/ML, Medical Image Analysis, Multimodal Deep Learning",
    contact: "shashankshetty@nitte.edu.in",
    image: "shashank.jpeg",
          mapImages:"cv.jpeg",

    achievements: "Distinguished Teacher Award (2024-25); multiple Q1/Q2 publications (IEEE Access, Springer); several patents issued (2023-2025); founder of a faculty startup.",
    location: "CV Raman block 4th floor",

    qualification: "Ph.D.",
    details: {
      qualifications: [
        "Ph.D. - Dept. of Information Technology, NITK Surathkal",
        "M.Tech - Computer Science & Engineering, NMAMIT",
        "B.E. - Computer Science & Engineering, Srinivas Institute of Technology"
      ],
      experience: [
        "Project Trainee - CDAC Pune (2013-2014)",
        "Assistant Professor (various grades) - NMAMIT (2014 onwards)",
        "Industry & research collaborations; startup co-founder"
      ],
      interests: [
        "Deep learning for medical imaging",
        "Federated learning",
        "IoT and cloud for healthcare",
        "Innovation & entrepreneurship"
      ],
      awards: [
        "Distinguished Teacher Award (2024-25)",
        "Outstanding Young Faculty Award (2022)",
        "Special Recognition Award for Innovative Faculty Start-up (2024)"
      ],
      patents: [
        "Multiple patent applications and issued patents between 2023-2025 (titles include AI-driven diagnostic systems, smart canes, medicine recognition systems, multimodal frameworks).",
        "Patent Title: A CROSS-CHAIN INTEROPERABILITY APPROACH FOR EFFICIENT PATIENT HEALTH RECORD MANAGEMENT WITH BLOCKCHAIN TECHNOLOGY - Application No: 202341082250 - Issued: Dec 29, 2023.",
        "Patent Title: A CUTTING-EDGE DESIGN FRAMEWORK FOR BIOMETRIC-ENABLED FOOD VENDING MACHINE WITH CLOUD INTEGRATION FOR ENHANCED DECISION-MAKING SUPPORT - Application No: 202341082249 - Issued: Dec 29, 2023.",
        

"Patent Title Automated Interstitial Lung Disease ILD Diagnosis System and Method Thereof Application No 202441062988 Issued Aug 30 2024", 
"Patent Title NeuroTrinet A Multimodal Deep Learning System for the Detection of Neurodegenerative Diseases Application No 202441063038 Issued Aug 30 2024",
 "Patent Title Multimodal Self-Learning Text Prompt Generator Framework Application No 202441067946 Issued Sep 13 2024", 
 "Patent Title Advanced Lung Disease Diagnostic System and Method Thereof Application No 202441066233 Issued Sep 13 2024", 
 "Patent Title Comprehensive Smart Cane with Advanced Navigational Aid System and Method Thereof Application No 202441055273 Issued July 26 2024", 
 "Patent Title Medicine Recognition and Dispensing Support System Application No 202441093424 Issued Dec 12 2024",
  "Patent Title AI-Driven Real-Time Object Detection and Voice-Based Assistance for Visually Impaired Application No 202541046504 Issued May 05 2025",
   "Patent Title Raksha Kavach A Secure Real-Time Biometric System for Emergency Health Records Access Application No 202541067432 Issued July 25 2025"

      ],
      publications: [
        "SMC-CNN: Stacked Multi-Channel Convolution Neural Network for Predicting Acute Brain Infarct From MRI Sequences (IEEE Access, 2024)",
        "A novel hybrid architecture for video frame prediction combining convLSTM & 3D CNN (J Real-Time Image Proc, 2025)",
        "MS-CheXNet: Explainable Lightweight Multi-Scale Dilated Network (MDPI Mathematics, 2022)",
        "Multiple Springer and IEEE conference/journal papers (2019-2024).",
        

"Cross-Modal Deep Learning-based Clinical Recommendation System for Radiology Report Generation from Chest X-rays International Journal of Engineering [https://www.ije.ir/article_172364.html](https://www.ije.ir/article_172364.html) Q2 Journal ESCI and Scopus IF 1.64", 
"Diagnostic Performance Evaluation of Deep Learning-Based Medical Text Modelling to Predict the Pulmonary Diseases from the Unstructured Radiology Free-Text Reports Acta Informatica Pragensia Volume 12 Issue 2 2023 [https://doi.org/10.18267/j.aip.214](https://doi.org/10.18267/j.aip.214) Q2 Journal Scopus IF 1.15",
 "Comprehensive Review of Multimodal Medical Data Analysis Open Issues and Future Research Directions Acta Informatica Pragensia AIP 11 3 423-457 2022 [https://doi.org/10.18267/j.aip.202](https://doi.org/10.18267/j.aip.202) Q2 Journal Scopus IF 1.15",
  "An Intelligent and Secure Real-Time Environment Monitoring System for Healthcare Using IoT and Cloud Computing with the Mobile Application Support In Image Based Computing for Food and Health Analytics Springer Cham 2023 [https://doi.org/10.1007/978-3-031-22959-6_5](https://doi.org/10.1007/978-3-031-22959-6_5) Springer Book Chapter Scopus Indexed",
   "Fog Computing Application for Biometric-Based Secure Access to Healthcare Data In Fog Computing for Healthcare 4.0 Environments Springer Cham 2021 [https://doi.org/10.1007/978-3-030-46197-3_15](https://doi.org/10.1007/978-3-030-46197-3_15) Springer Book Chapter",
    "Medical Knowledge-Based Deep Learning Framework for Disease Prediction on Unstructured Radiology Free-Text Reports Under Low Data Condition Proceedings of EANN 2020 International Neural Networks Society vol 2 Springer Cham 2020 [https://doi.org/10.1007/978-3-030-48791-1_27](https://doi.org/10.1007/978-3-030-48791-1_27) Core Ranked Conference Springer",
     "A Smart Biometric-Based Public Distribution System with Chatbot and Cloud Platform Support In Sustainable Communication Networks and Application LNDECT vol 55 Springer Singapore 2021 [https://doi.org/10.1007/978-981-15-8677-4_10](https://doi.org/10.1007/978-981-15-8677-4_10) Scopus Indexed Springer", 
     "SAF-Sutra A Prototype of Remote Smart Waste Segregation and Garbage Level Monitoring System 2020 International Conference on Communication and Signal Processing ICCSP Chennai India pp 0363-0367 doi 10.1109/ICCSP48568.2020.9182408 Scopus Indexed IEEE", 
     "HydroStack A Hybrid Meta-Ensemble Machine Learning Framework for Accurate Annual Rainfall Prediction 2024 8th International Conference on I-SMAC IoT in Social Mobile Analytics and Cloud I-SMAC Kirtipur Nepal 2024 pp 1926-1934 doi 10.1109/ISMAC61858.2024.10714739 Scopus Indexed Springer", 
     "A Systematic Analysis on Task Scheduling Algorithms for Resource Allocation of Virtual Machines on Cloud Computing Environments 2023 International Conference on Recent Trends in Electronics and Communication ICRTEC Mysore India 2023 pp 1-6 doi 10.1109/ICRTEC56977.2023.10111894", 
     "Analysis and Prediction of Fantasy Cricket Contest Winners Using Machine Learning Techniques In Evolution in Computational Intelligence AISC vol 1176 Springer Singapore 2021 [https://doi.org/10.1007/978-981-15-5788-0_43](https://doi.org/10.1007/978-981-15-5788-0_43) Scopus Indexed Springer", 
     "AI based Solar Powered Railway Track Crack Detection and Notification System with Chatbot Support 2019 Third International Conference on I-SMAC IoT in Social Mobile Analytics and Cloud I-SMAC Palladam India 2019 pp 565-571 doi 10.1109/I-SMAC47947.2019.9032670 Scopus Indexed IEEE",
      "A Novel Third Party Integrity Checker TPIC based Data Auditing for Security of the Dynamic Streaming Client Data in a Cloud Infrastructure 2018 International Conference on Electrical Electronics Communication Computer and Optimization Techniques ICEECCOT Mysuru India 2018 pp 533-538 doi 10.1109/ICEECCOT43722.2018.9001384 Scopus Indexed IEEE", 
      "Ote-OCR based text recognition and extraction from video frames 2014 IEEE 8th International Conference on Intelligent Systems and Control ISCO Coimbatore India 2014 pp 229-232 doi 10.1109/ISCO.2014.7103949",
       "Optical Character Recognition for Alphanumerical Character Verification in Video Frames In Artificial Intelligence and Evolutionary Algorithms in Engineering Systems AISC vol 324 Springer New Delhi 2015 [https://doi.org/10.1007/978-81-322-2126-5_10](https://doi.org/10.1007/978-81-322-2126-5_10) Scopus Indexed Springer"

      ],
      researchFunding: [
        "NUFR2 Grant (Sanction Order No: N/RG/NUFR2/NMAMIT/2024/06) Project: 'AI Chain Fusion' Rs. 1,50,000/-"
      ],
      projectsGuided: [
        "Ph.D projects: 02",
        "Multiple BE projects"
      ]
    }
  },
  {
    id: 5,
    name: "Dr. Govindaraj P",
    designation: "Associate Professor",
    specialization: "Machine Learning, Medical Image Processing, Signal Processing",
    contact: "govindaraj.p@nitte.edu.in",
    image: "govindraj.jpeg",
          mapImages:"apj.jpeg",

    achievements: "Publications in Springer, Elsevier and other journals; PhD supervision; multiple international conference papers.",
    location: "APJ block 5th floor",

    qualification: "Ph.D.",
    details: {
      qualifications: [
        "Ph.D. - VIT, Vellore",
        "M.Tech - CiTech (VTU affiliated, Bengaluru)",
        "B.E. - Canara Engineering College",
        "Worked at Vivekananda College of Engineering and Technology Puttur as Associate Professor in Artificial Intelligence and Machine Learning Department from October 2021 to 14-07-2025", 
        "Worked at AJ Institute of Engineering and Technology as Associate Professor in ISE Department from September 2020 to October 2021",
         "Worked as Institute Post-Doctoral Fellow at IIT Guwahati from May 2019 to June 2020"

      ],
      experience: [
        "Institute Post-Doctoral Fellow - IIT Guwahati (May 2019 - Jun 2020)",
        "Associate Professor roles at other colleges (prior to joining NMAMIT)"
      ],
      interests: [
        "Machine Learning",
        "Deep Learning",
        "Medical Image Processing",
        "Signal Processing"
      ],
      publications: [
        "Robust feature descriptor employing Square triangle tessellation for shape retrieval (Wireless Personal Communication, 2022)",
        "Simple shape descriptor merging arithmetical wrap around technique (Wireless Personal Communication, 2021)",
        "2D Shape Retrieval scheme based on Phase Congruency and HOG (Signal, Image and Video Processing, 2019)",
        "Hexagonal Grid based triangulated feature descriptor for shape retrieval (Pattern Recognition Letters, 2018)",
        "Book chapter: Novel Feature Extraction Strategies Supporting 2D Shape Description and Retrieval (Springer, 2020)",
        "Auto Segmentation and Classification for Dental Carries Detection Using U-Net and CNN Models Ravi Narayana K S Dr Uma Pare Dr Govindaraj P Divya A International Conference on Responsible Artificial Intelligence ICRAI 2024 Mangalore University",
         "Autologous Blood Transfusion Automated Model Using Semi-intraoperative Cell Salvaging Technique Rushambwa M.C Mythili A Palanniappan R Govindaraj P Chimonyo K.B International Conference on Signal and Data Processing 2023 India",
          "Ring Partition and DWT based Perceptual Image Hashing to Indexing and Retrieval of Near-Identical Images Govindaraj P Sandeep R ICACC2015 Kochi ISBN 978-1-4673-6993-0 pp 421-425"

      ],
      projectsGuided: ["B.E Projects: 10", "PhD Candidates Supervised: 03"],
      subjectsTeaching: [
        "Machine Learning",
        "Theory of Computation",
        "Operating Systems",
        "Data Mining",
        "Analog & Digital Electronics",
        "Discrete Mathematics"
      ]
    }
  },
  {
    id: 6,
    name: "Dr. Keerthana B Chigateri",
    designation: "Assistant Professor Gd-III",
    specialization: "Machine Learning, Data Science",
    contact: "keerthanabc@nitte.edu.in",
    image: "keerthana.jpeg",
          mapImages:"apj.jpeg",

    achievements: "Infosys award recipient; publications and patents listed in faculty dossier.",
    location: "APJ block 4th floor 4th cabin",

    qualification: "Ph.D.",
    details: {
      qualifications: ["B.E", "M.Tech", "Ph.D."],
      experience: ["Prior faculty experience at SDMCET Dharwad"],
      interests: ["Machine Learning", "Data Science"],
      publications: ["3 journal articles, 4 book chapters, ~10 international conference papers"],
      departmentalResponsibilities: ["Higher Studies Coordinator", "ACE", "NBA", "NAAC", "CTC"]
    }
  },
  {
    id: 7,
    name: "Ms. Ankitha A Nayak",
    designation: "Assistant Professor Gd-II",
    specialization: "Information Science / Computer Science",
    contact: "ankitha@nitte.edu.in",
    image: "ankitha.jpeg",
        mapImages:"cv.jpeg",
 
    achievements: "M.Tech from NMAMIT; pursuing PhD at NMAMIT; prior teaching experience at PESITM Shivamogga.",
    location: "CV Raman block 3rd floor",

    qualification: "M.Tech",
    details: {
      qualifications: [
        "B.E. - Information Science & Engineering (VTU)",
        "M.Tech - Computer Science & Engineering (NMAMIT)",
        "Pursuing Ph.D. - NMAMIT"
      ],
      experience: ["PES Institute of Technology and Management (PESITM), Shivamogga"],
      interests: [
        "Recognized as Bronze Partner faculty from Infosys Ltd in the year 2018",
        "NSS Program Officer, NMAM Institute of Technology (NMAMIT), Nitte",
        "NSS IT Wing Coordinator, NMAMIT, Nitte",
        "NBA Criteria 5 Department Coordinator, Computer Science and Engineering (CSE), NMAMIT, Nitte",
        "HPE CPP Mentor NMAMIT Nitte", 
        "MoU Department Coordinator CSE NMAMIT Nitte",
         "Final Year Internship Department Coordinator NMAMIT Nitte",
          "Coordinator for TiE Mangalore under the aegis of the IIC NMAMIT Nitte",
           "SPOC CSE Department Centre for Career Skills and Development CCSD NMAMIT", 
           "Institution Feel Facilitator NMAMIT Nitte",
            "Internal Staff Coordinator of New Age Innovation Network NAIN Centre NMAMIT a unit of Karnataka Innovation and Technology Society KITS Dept of Electronics IT BT and S and T Government of Karnataka",
             "Departmental NAAC Criterion 1 Member", 
             "INCRIDEA Cultural Coordinator 2024-2025"

      ],
      publications: [
        "Conference & journal contributions listed in faculty file",
        "CAREER ORIENTED PREPARATION SYSTEM, 202541015842 A, Issued Mar 7, 2025",
        "A METHOD FOR AUTOMATED ANNOTATION FOR ORTHOPANTOMOGRAM (OPG) RADIOGRAPHS, 202441059301 A, Issued Aug 9, 2024",
        "AUTOMATED DIGITAL METHOD FOR MEASURING THE AXIAL INCLINATION OF TEETH USING ORTHOPANTOMOGRAM, 202441041665 A, Issued Jun 7, 2024",
        "A study on AI applications for orthodontics and malocclusion detection approaches Proc 2024 IEEE International Conference on Distributed Computing VLSI Electrical Circuits and Robotics DISCOVER Oct 2024 DOI 10.1109/DISCOVER62353.2024.10750579",
         "A systematic analysis on task scheduling algorithms for resource allocation of virtual machines on cloud computing environments Proc 2023 International Conference on Recent Trends in Electronics and Communication ICRTEC Mysore India May 2023 DOI 10.1109/ICRTEC56977.2023.10111894",
          "Various challenges in video watermarking for Android mobile devices Proc 2015 International Conference on Information Processing ICIP Dec 2015 DOI 10.1109/INFOP.2015.7489388",
           "Video watermarking for Android mobile devices Proc 3rd International Conference on Computing for Sustainable Global Development INDIACom New Delhi India Mar 16–18 2016 ISBN 978-9-3805-4421-2",
            "A comprehensive survey on content analysis and its challenges In Evolutionary Computing and Mobile Sustainable Networks Jan 2021 pp 761–771 DOI 10.1007/978-981-15-5258-8_70"

      ],
      patents: [
        "Career Oriented Preparation System 202541015842 A Issued Mar 7 2025",
         "A Method for Automated Annotation for Orthopantomogram OPG Radiographs 202441059301 A Issued Aug 9 2024",
          "Automated Digital Method for Measuring the Axial Inclination of Teeth Using Orthopantomogram 202441041665 A Issued Jun 7 2024",
           "A Multimodal Watermarked Dataset Generation System 202441027320 A Issued Apr 12 2024",
            "Multimodal Self-Learning Text Prompt Generator Framework 202441067946 A Issued Sep 13 2024"

      ]
    }
  },
  {
    id: 8,
    name: "Mr. Piyush Goel",
    designation: "Professor of Practice",
    specialization: "Industry-focused Computer Science & Engineering",
    contact: "",
    image: "piyush.jpeg",
        mapImages:"cv.jpeg",
    achievements: "UG & PG from IIT Kharagpur; ~15 years industry experience and ~17 years research/teaching involvement.",
    location: "CV Raman block 4th floor",

    qualification: "M.Tech",
    details: {
      qualifications: ["UG: IIT Kharagpur (2007) - CSE", "PG: IIT Kharagpur (2008) - CSE"],
      experience: ["~15 years industry experience", "~17 years research involvement since undergrad"]
    }
  },
  {
    id: 9,
    name: "Dr. Desai Karanam Sreekanta",
    designation: "Professor",
    specialization: "Credit Risk Evaluation, Evolutionary Neuro-Fuzzy Logic",
    contact: "sreekantha@nitte.edu.in",
    image: "desai.jpeg",
        mapImages:"cv.jpeg",

    achievements: "Ph.D. in Computer Studies (Symbiosis, 2014); Research Publication Award (VGST 2020-21); Outstanding reviewer for Elsevier (2017).",
    location:"CV Raman block 4th floor",

    qualification: "Ph.D.",
    details: {
      qualifications: [
        "Ph.D. in Computer Studies - Symbiosis International University (2014)",
        "M.Phil in Computer Science - Periyar University (2009)",
        "MCA - Sri JCE Mysore (1993)",
        "B.Sc (Electronics) - Gulbarga University (1989)"
      ],
      experience: [
        "Academic & research roles; analyst programmer in industry (Forbes Gokak Ltd.)",
        "Extensive teaching and research supervision",
        "M.Tech and BE(CSE) Teaching Experience: 3.0 years",
        "M.Sc (CS) / UG Teaching Experience (BCA, B.Sc): 16 Years",
        "Professor in the Dept. of Computer Science and Engineering at NMAM Institute of Technology, Nitte from November 2014"
      ],
      achievements: [
        "Research Publication Award (Vision Group on Science & Technology, Govt. of India, 2020-21)",
        "Outstanding Research paper reviewer - Elsevier (2017)",
        "Certificate of Reviewing Applied Soft Computing Journal from ELSEVIER publications in 2019",
        "Certificate of Outstanding Contribution in Reviewing from AIDE-2019",
        "Secured Consolation Prize in Project of the Year Award Expro 2019 for student project guided by me on 16 April 2019",
         "Awarded Outstanding Contribution in Reviewing in Nov 2016 by Applied Soft Computing Journal from Elsevier publications",
          "Awarded the Best Paper of International Conference in IEEE ICCCIC 2018 at TCE Madurai in December 2018",
           "Awarded the Second Best Paper of the Conference in IEEE ICCCIC 2017 in Coimbatore in December 2017", 
           "Awarded Govt of Karnataka Vision Group on Science and Technology VGST KFist Level-1 Project Award on 16 July 2014 at IISc TATA Auditorium Bangalore", 
           "Awarded Best Paper of International Conference cash prize Rs 10,000 in International Conference on Management of MSME organized by Institute of Management Technology Nagpur in September 2010",
            "Second Rank to Gulbarga University Gulbarga in B.Sc Degree Examination April 1989", "National Merit Scholarship from Govt of India during 1990 to 1992",
             "Andhra Bhasha Visharada Certificate from Vidya Samvardhini Parishad Bangalore in 1988"

      ],
      publications: [
        "Multiple journal and conference publications.",
        "Laxman Khandare, Dr. D.K.Sreekantha, Analysis on Privacy Protection in Cloudlet and Edge Technology, 2019 5th International Conference on Computing Communication Control and Automation (ICCUBEA), Pune",
        "Dr. D.K.Sreekantha, Rhea et.al, Prediction of difficulties in Intubation using Expert system at IEEE International Conference Discover-2019",
        "Credit Risk Evaluation of Dairy Farming Using Fuzzy Logic Dr D.K. Sreekantha Dr R.H. Fattepur S.R. Fattepur International Science Index International Science University eISSN 1307-6892 pp 2043-2048 World Academy of Science and Engineering Technology Paris France January 2016 waset.org/pdf/books/?id=40514&pageNumber=1480",
         "A Review of Applications of Expert Systems in Medical Sciences Dr D.K. Sreekantha T.M. Girish Dr R.H. Fattepur International Science Index International Science University eISSN 1307-6892 World Academy of Science and Engineering Technology Paris France pp 2063-2066 January 2016",
          "Computing Techniques in Agriculture A Study Dr D.K. Sreekantha Dr Sarojadevi H Dr Niranjan Chiplunkar International Journal of Engineering Research and Technology ISSN 2278-0181 Vol 3 Issue 19 ESRSA Publications May 2015",
           "Survey of Soft Computing Techniques in Neuro Sciences Dr D.K. Sreekantha T.M. Girish International Journal of Soft Computing AI and Applications Vol 4 No 2 DOI 10.5121/ijscai.2015.4201 May 2015", 
           "Credit Risk Evaluation of Healthcare Industry using Soft Computing Dr D.K. Sreekantha Dr R.V. Kulkarni International Journal of Applied Engineering Research IJAER ISSN 0973-4562 Vol 9 No 21 2014 pp 11527-11547 November 2014",
            "Survey of MSME Insurance Risk Assessment Techniques Dr D.K. Sreekantha Dr R.V. Kulkarni International Journal of Advanced Research in Management and Social Sciences Greenfield Advanced Publishing House Volume 2 Issue 9 pp 64-81 ISSN 2278-6236 September 2013", 
            "Credit Risk Evaluation Using Knowledge Mining Dr D.K. Sreekantha Dr R.V. Kulkarni International Journal of Knowledge Engineering ISSN 0976-5816 Volume 3 Issue 2 2012 pp 178-183 October 2012", 
            "Expert System Design for Credit Risk Evaluation using Neuro Fuzzy Logic Dr D.K. Sreekantha Dr R.V. Kulkarni Expert Systems The Journal of Knowledge Engineering Wiley Blackwell ISSN 0266-4720 Volume 29 Issue 1 November 2010",
             "The Survey of Credit Risk Assessment Techniques Dr D.K. Sreekantha Dr R.V. Kulkarni International Journal of Engineering and Technology Management and Applied Sciences Vol 2 Issue 1 pp 61-70 Graphic Era Deemed University Dehradun June 2010",
              "Knowledgebase Design for Credit Risk Evaluation using Evolutionary Neuro Fuzzy Logic Dr D.K. Sreekantha Dr R.V. Kulkarni International Journal of Pharma and Bio Sciences ISSN 0975-6299 Volume 4 Issue 1 Elsevier Publications June 2010",
              "Prediction of Difficulties in Intubation Using Expert System Dr D.K. Sreekantha Rhea et al IEEE Xplore Digital Library Aug 2019 DOI 10.1109/ICCIC.2018.8782385",
               "Prediction of Difficulties in Mask Ventilation Using Machine Learning Technologies Dr D.K. Sreekantha Roline et al IEEE International Conference Discover 2019 Manipal Institute of Technology Manipal 11-12 August 2019", 
               "Applications of IoT in Smart City A Study Dr D.K. Sreekantha Anitha International Journal of Engineering Research and Technology Volume 8 Issue 5 May 2019", 
               "Sonet DCS Self-Healing Network Control Architecture Implementation by Survivable Fiber Optic Network Dr Sairam Dr D.K. Sreekantha Journal of Advanced Research in Dynamical and Control Systems Vol 11 03 Special Issue 2019 Scopus Indexed", 
               "A Study of Encryption Techniques to Protect the Patient Privacy in Healthcare Systems Khandare Laxman 2019 International Conference on Computing for Sustainable Global Development",
                "Prediction of Difficulties in Airway Management Using Machine Learning Algorithms Dr D.K. Sreekantha Rhea et al IEEE Xplore Digital Library Aug 2019 DOI 10.1109/ICCIC.2018.8782385",
                 "Applications of Unmanned Aerial Vehicles in Agriculture UAV Study Dr D.K. Sreekantha Krishna Prasad International Journal for Research in Applied Science and Engineering Technology Volume 6 Issue V May 2018",
                  "Applications of Expert Systems for Agricultural Crop Disease Diagnosis A Review M Deepthi Dr D.K. Sreekantha IEEE Xplore Digital Library 2017 pp 222-229",
                   "Agricultural Crop Monitoring Using IoT A Study Dr D.K. Sreekantha Kavya A.M IEEE Xplore Digital Library 2017 pp 134-139"


      ]
      
    }
  },
  {
    id: 10,
    name: "Dr. Raghunandan Rao",
    designation: "Associate Professor",
    specialization: "Cryptography & Network Security, Cyber Security, Blockchain",
    contact: "raghunandan@nitte.edu.in",
    image: "raghu.jpeg",
     mapImages:"apj.jpeg",
    achievements: "Visiting scholar at Pennsylvania State University; coordinator roles for major events; multiple achievements in project guidance and event organization.",
    location: "APJ block 5th floor",

    qualification: "Ph.D.",
    details: {
      qualifications: [
        "Ph.D. in Cryptography & Network Security - VTU Belagavi (2022)",
        "M.Tech in CSE - VTU (2013)",
        "B.E. in CSE - VTU (2009)"
      ],
      experience: [
        "Associate Professor September 2023 to till date",
         "Assistant Professor III Jan 2022 to till date at NMAM Institute of Technology Nitte 574110", 
         "Assistant Professor II 01-03-2014 to 04-01-2022 at NMAM Institute of Technology Nitte 574110",
          "Assistant Professor I July 2013 to 28-02-2014 at NMAM Institute of Technology Nitte 574110",
           "Lecturer September 2009 to June 2013 at P.A. College of Engineering Mangalore Karnataka India"

      ],
      interests: ["Cryptography and Network Security", "Cyber Security", "Blockchain Technology", "Cyber Physical Systems"],
      achievements: ["Visiting Scholar for 1 month at Pennsylvania State University Harrisburg USA March 28 2024 to May 1 2024",
         "A project titled TULIPU A Digital Transformation for Promoting Tulu Culture carried out under my guidance was awarded the State-Level Best Project of the Year during the State-Level Poster Presentation and Project Exhibition at Sharnbasava University Kalaburagi on 9 and 10 August 2024"
          ],
        publications: [
  "Key generation and security analysis of text cryptography using cubic power of Pell's equation International Conference on Intelligent Computing Instrumentation and Control Technologies ICICICT Kannur India 2017",
   "Enhanced RSA algorithm using fake modulus and fake public key exponent International Conference on Electrical Electronics Communication Computer and Optimization Techniques ICEECCOT Mysuru India 2018", 
   "Comparative analysis of encryption and decryption techniques using Mersenne prime numbers and phony modulus to avoid factorization attack of RSA International Conference on Advanced Mechatronic Systems ICAMechS Kusatsu Japan 2019",
    "Securing media information using hybrid transposition using Fisher Yates algorithm and RSA public key algorithm using Pell’s cubic equation Advances in Artificial Intelligence and Data Engineering Select Proceedings of AIDE 2019 NMAMIT Nitte India 2021", 
    "Analysis of an enhanced dual RSA algorithm using Pell’s equation to hide public key exponent and a fake modulus to avoid factorization attack Advances in Artificial Intelligence and Data Engineering Select Proceedings of AIDE 2019 NMAMIT Nitte India 2021",
     "Sensor Integration and Information Sharing for Automated Electric Vehicles for Better Estimation of the Surroundings Computer Communication Networking and IoT Proceedings of 5th ICICC 2021 Volume 2 2022", 
     "Implementation of Non-Linear Feedback Stream Cipher System through Hybrid Block Cipher Mode to Enhance the Resistivity and Computation Speed of AES IEEE 9th Uttar Pradesh Section International Conference on Electrical Electronics and Computer Engineering UPCON Prayagraj India 2022", 
     "Preserving Confidentiality against Factorization Attacks using Fake Modulus Approach in RSA and its Security Analysis IEEE 9th Uttar Pradesh Section International Conference on Electrical Electronics and Computer Engineering UPCON Prayagraj India 2022", 
     "Security Attacks and Key Challenges in Blockchain Technology A Survey Third International Conference on Smart Technologies in Computing Electrical and Electronics ICSTCEE Bengaluru India 2022", 
     "Image Based Crack Recognition on Concrete Structures Using Convolutional Neural Networks Third International Conference on Smart Technologies in Computing Electrical and Electronics ICSTCEE Bengaluru India 2022",
      "Enhancement of Resistivity and Computation Speed through Non-Linear Feedback using Cipher Feedback Mode for AES International Conference on Artificial Intelligence and Data Engineering AIDE NMAMIT Nitte 2022", 
      "Software Re-Engineering using Cloud Computing Platform 5th International Conference on Smart Systems and Inventive Technology ICSSIT Tirunelveli India 2022", 
      "Research on Reasonable Color Matching Method of Interior Decoration Materials Based on Image Segmentation Second International Conference on Smart Technologies for Smart Nation SmartTechCon Singapore 2023",
       "Quantum Based Macorpgraphy System Implementations for Attacks in Data Maintenance 4th International Conference on Advance Computing and Innovative Technologies in Engineering ICACITE Greater Noida India 2024",
        "Machine Learning for Network Traffic in Home Automation IoT Systems International Conference on Communication Computing and Energy Efficient Technologies I3CEET Gautam Buddha Nagar India 2025",
         "Cricket Player’s Performance Prediction Using Machine Learning International Conference on Artificial Intelligence and Data Engineering AIDE NMAMIT Nitte 2025", 
         "Supply chain tracking of drugs using Ethereum International Conference on Artificial Intelligence and Data Engineering AIDE NMAMIT Nitte 2025", 
         "Spatial Analysis and Morphological Clustering of Barchan Dunes Using Advanced Computational Techniques 3rd International Conference on Intelligent Data Communication Technologies and Internet of Things IDCIoT Bengaluru India 2025"

]
    }
  },
  {
    id: 11,
    name: "Dr. Sandeep K Hegde",
    designation: "Associate Professor",
    specialization: "Machine Learning, AI for healthcare and chronic disease prediction",
    contact: "",
    image: "sandeep.jpeg",
        mapImages:"apj.jpeg",

    achievements: "Multiple journal articles on hybrid approaches in AI, recognition as Bronze Partner faculty by Infosys (2018).",
    location: "APJ block 5th floor",

    qualification: "Ph.D., Mtech",
    
    details: {
      qualifications: ["Ph.D (Visvesvaraya Technological University)", "M.Tech 2012 - VTU", "B.E. 2007 - VTU"],
      experience: ["Assistant Professor roles; industry experience at TCS as Assistant System Engineer (2007-2010)", "Academic roles at MITE and NMAMIT"],
      AreasofInterest: ["Machine learning", "Artificial Intelligence", "Data Mining", "Software analytics", "Cyber security"],
      achievements: [ "An Efficient and Transparent Financial Transaction System using Decentralized Finance (DeFi) based on Blockchain Technology.2024 2nd International Conference on Recent Advances in Information Technology for Sustainable Development (ICRAIS). IEEE, 2024 held at Manipal University.","Recognized as Bronze Partner faculty from Infosys Ltd in the year 2018."],
      publications: ["Hybrid Adam_POA Hybrid Adam Pufferfish Optimization Algorithm Based Load Balancing in Cloud Computing Hegde S.K Hegde R Kumar C.N et al SN Computer Science 6 178 2025 [https://doi.org/10.1007/s42979-024-03577-8](https://doi.org/10.1007/s42979-024-03577-8)",
       "Hybrid approach for lung cancer detection based on deep learning and machine learning Hegde Sandeep Kumar et al Journal of Autonomous Intelligence 7.5 2024", 
       "Recursive Subspace Based Feature Selection Approach for Early Risk Prediction of Chronic Disease in Patients Hegde Sandeepkumar Monica R Mundada International Journal of Bioinformatics Research and Applications Inderscience Volume 15 Issue 1 2022 Scopus Indexed",
        "Hybrid generative regression based deep intelligence to predict the risk of chronic disease Hegde Sandeepkumar Monica R Mundada International Journal of Intelligent Computing and Cybernetics Emerald Volume 15 Issue 1 2022 Scopus Indexed",
         "Early prediction of chronic disease using an efficient machine learning algorithm through adaptive probabilistic divergence based feature selection approach Hegde Sandeepkumar Mundada M.R International Journal of Pervasive Computing and Communications Emerald Vol 17 Issue 1 2021 [https://doi.org/10.1108/IJPCC-04-2020-0018](https://doi.org/10.1108/IJPCC-04-2020-0018) Scopus Indexed",
          "Design of Software Reliability Growth Model for Improving Accuracy in the Software Development Life Cycle SDLC Kadam Amol K et al International Journal of Intelligent Systems and Applications in Engineering 12.1s 2024 pp 38-50 Scopus Indexed",
           "Optimized deep neural network based predictive model for customer attrition analysis in the banking sector Hegde Sandeepkumar Monica R Mundada Recent Patents on Engineering Bentham Science 14.3 2020 pp 412-421 Scopus Indexed", "Binary logistic gradient transformation based behavioral modeling for the early mental health illness diagnosis Hegde Sandeepkumar Hegde Rajalaxmi International Journal of Emerging Trends in Engineering Research 2020 pp 4140-4145 Volume 8 Issue 18 Scopus Indexed", 
           "Deep recurrent network based feature selection using single matrix normalization and eigen vectors for analyzing sentiments Hegde Rajalaxmi Hegde Sandeepkumar International Journal of Innovative Technology and Exploring Engineering 2019 Volume 8 Issue 10 Scopus Indexed",
            "Symmetry based feature selection with multi layer perceptron for the prediction of chronic disease Hegde Sandeepkumar Hegde Rajalaxmi International Journal of Recent Technology and Engineering 8.2 2019 pp 3316-3322 Scopus Indexed",

"Voting Classifier Based Machine Learning Technique for the Prediction of the Traffic Flow for the Intelligent Transportation System Hegde Sandeep Kumar Rajalaxmi Hegde Thangavel Murugan Digital Convergence in Intelligent Mobility Systems 2025 pp 347-362", 
"Smart Traffic Monitoring and Control Using Drone Swarms Technology in Urban Areas Hegde Sandeep Kumar Rajalaxmi Hegde Drone Applications for Industry 5.0 IGI Global 2024 pp 204-217",
 "Cloud Robotics and Automation A Comprehensive Study on Techniques Taxonomy Applications and Research Issues Hegde Sandeep Kumar Rajalaxmi Hegde Thangavel Murugan Shaping the Future of Automation With Cloud Enhanced Robotics 2024 pp 65-77", 
 "An Automated Text Summarization and Machine Learning Based Framework for Heart Disease Prediction Hegde Sandeep Kumar Rajalaxmi Hegde Handbook of Research on Data Science and Cybersecurity Innovations in Industry 4.0 Technologies IGI Global 2023 pp 187-198",
  "An Energy-Efficient Keyless Approach to Home Security Using Internet of Things Hegde Sandeep Kumar Rajalaxmi Hegde Energy Systems Design for Low-Power Computing IGI Global 2023 pp 235-256", 
  "Sentiment Analysis and Feature Reduction using Arboreal Monkey Compression algorithm with Deep Modified Neural Network Classifier Hegde Sandeepkumar Rajalaxmi Hegde Internet of Behaviors IoB Taylor and Francis CRC Press 2022 Scopus Indexed", 
  "Machine Learning Based Approach for Predictive Analytics in Healthcare Hegde Sandeepkumar Monica R Mundada Deep Learning Applications for Cyber-Physical Systems IGI Global 2022 pp 182-206",
  "Deep Learning Based Predictive Model to Capture Consumer Emotion from the Ecommerce Sector using Sentiment Analysis Technique Hegde Sandeep Kumar Rajalaxmi Hegde M.S. Rajeshwari 2025 International Conference on Intelligent and Innovative Technologies in Computing Electrical and Electronics IITCEE IEEE 2025",
   "Recurrent Neural Networks based Bi-LSTM with Sentiment Analysis and Transfer Learning approach for Medicine Recommendation System Hegde Sandeep Kumar Rajalaxmi Hegde Thangavel Murugan 2025 3rd International Conference on Advancement in Computation and Computer Technologies InCACCT IEEE 2025",
    "Enhancing Emotion Recognition using Advanced Speech Processing Techniques Hegde Rajalaxmi Sandeep Kumar Hegde 2025 International Conference on Multi-Agent Systems for Collaborative Intelligence ICMSCI IEEE 2025",
     "An Efficient and Transparent Financial Transaction System using Decentralized Finance DeFi based on Blockchain Technology Hegde Sandeep Kumar Rajalaxmi Hegde 2024 2nd International Conference on Recent Advances in Information Technology for Sustainable Development ICRAIS IEEE 2024", 
     "Automatic Text Summarization Using Graph-Based Recurrent Attention Model Hegde Rajalaxmi Sandeep Kumar Hegde S. Seema Adaptive Intelligence Select Proceedings of InCITe 2024 Volume 11280 2025 p. 363", 
     "Multilingual Mysteries The Art of Automated Language Identification Hegde Rajalaxmi Sandeep Kumar Hegde 2024 2nd International Conference on Recent Advances in Information Technology for Sustainable Development ICRAIS IEEE 2024", 
     "Early prediction of thyroid cancer using hybrid combination of swarm optimization and meta classifier based machine learning algorithm Hegde Sandeep Kumar Rajalaxmi Hegde Thangavel Murugan 2024 Second International Conference on Intelligent Cyber Physical Systems and Internet of Things ICoICI IEEE 2024", 
     "XGSVM Based Ensemble Machine Learning Model for the Early Prediction of Pancreatic Cancer Hegde Sandeep Kumar Rajalaxmi Hegde Thangavel Murugan 2024 Second International Conference on Networks Multimedia and Information Technology NMITCON IEEE 2024",
      "Automatic Text Summarization Using Graph-Based Recurrent Attention Model GBRAM Hegde R Hegde S.K Seema S Murugan T International Conference on Information Technology Springer Nature Singapore 2024 pp 363-370"



]
      
    }
  },
  {
      id: 12,
  name: "Ms. Rajashree",
  designation: "Assistant Professor Gd-I",
  specialization: "Machine Learning",
  contact: "rajashree@nitte.edu.in",
  image: "oops.jpeg",
      mapImages:"cv.jpeg",

  achievements: "Significant collaborative project completed; Published papers in international and national conferences.",
  location: "CV Raman block 3rd floor",

  qualification: "BE, M.Tech, Ph.D (Pursuing)",

  details: {
    qualifications: [
      "BE – Mangalore Institute of Technology (VTU), 2011",
      "M.Tech – Mangalore Institute of Technology (VTU), 2016",
      "Ph.D – Pursuing"
    ],
    experience: [
      "Assistant Professor Gd-I at NMAMIT since 15-07-2016",
      "1.5 years teaching experience at Indira Shiva Rao Polytechnic, Udupi"
    ],
    interests: [
      "Machine Learning"
    ],
    publications: [
      "International Conferences: 2",
      "National Conferences: 2"
    ],
    professionalMemberships: [
      "ISTE",
      "Scopus Author ID: 57211392309"
    ],
    collaborativeProjects: [
      "1 significant collaborative project"
    ],
    subjectsTeaching: [
      "Computer Networks",
      "Mobile Application Development",
      "Object Oriented Programming in Java"
    ]
  }

  },
  {
     id: 13,
  name: "Ms. Vaishali Bangera",
  designation: "Assistant Professor Gd-I",
  specialization: "Machine Learning",
  contact: "vaishali.bangera@nitte.edu.in",
  image: "vaishali.jpeg",
      mapImages:"apj.jpeg",

  achievements: "Published multiple international conference papers; Patent published: AUTOMATED VIDEO SUMMARIZATION AND AUDIO OUTPUT SYSTEM AND METHOD.",
  location: "APJ block 5th floor",

  qualification: "B.Tech, M.Tech, Ph.D (Pursuing)",
  details: {
    qualifications: [
      "B.Tech – Shri Madhwa Vadiraja Institute of Technology and Management, Bantakal (2020)",
      "M.Tech – NMAMIT, Nitte (2022)",
      "Ph.D – NMAMIT, Nitte (Pursuing)"
    ],
    experience: [
      "Assistant Professor Gd-I at NMAMIT since 29-07-2022"
    ],
    interests: [
      "Machine Learning"
    ],
    publications: [
      "Vaishali, M. Ashwin Shenoy, P. R. Betrabet and K. R. N.S., “Helmet Detection using Machine Learning Approach,” 2022 3rd International Conference on Smart Electronics and Communication (ICOSEC), Trichy, India, 2022, pp. 1383–1388.",
      "Vaishali, Hegde S., “Image Captioning on Apparel Using Neural Network.” In Proceedings of the International Conference on Intelligent Computing, Communication and Information Security (ICICCIS 2022). Algorithms for Intelligent Systems. Springer, Singapore, 2023.",
      "Aravinda, C. V., Sannidhan, M. S., Bangera, V., Shetty, J., Shetty, V., & Kochari, V., “Detection and Classification of Peripheral Plasmodium Parasites in Blood Smears using Filters and Machine Learning Algorithms,” ATAIT Conference, 2023, pp. 1–14.",
      "Bangera, Vaishali, et al., “Ocular Disease Detection using Machine Learning,” 2024 8th International Conference on Electronics, Communication and Aerospace Technology (ICECA). IEEE, 2024.",
      "Prathyakshini, Prathwini, N. Pratheeksha Hegde, Vaishali, N. Rashmi and A. P. Kumar, “Deep Learning Based Automated Lip Reading for Deaf,” 2024 3rd International Conference for Advancement in Technology (ICONAT), Goa, India, 2024, pp. 1–7."
    ],
    professionalMemberships: [
      "ORCID ID: 0009-0008-3550-5208",
      "Scopus Author ID: 58575357000",
      "ResearchGate: https://www.researchgate.net/profile/Vaishali-Bangera"
    ]
  }

  },
  {
      id: 14,
  name: "Mr. Prithviraj Jain",
  designation: "Assistant Professor Gd-II",
  specialization: "Machine Learning, Big Data Analytics",
  contact: "prithvi.jain@nitte.edu.in",
  image: "prithvi.jpeg",
      mapImages:"ram.jpeg",
  achievements: "Published multiple IEEE and international journal papers; Published patents on gesture-driven control and automated intruder detection.",
  location: "Ramanujan block 4th floor",

  qualification: "B.E, M.Tech, Ph.D (Pursuing)",

  details: {
    qualifications: [
      "Pursuing Ph.D – VTU Belagavi",
      "M.Tech – Alvas Institute of Engineering and Technology, 2015",
      "B.E – Bahubali College of Engineering, 2011"
    ],

    experience: [
      "Assistant Professor in CSE at SDM Institute of Technology, Ujire (September 2016 – July 2023)",
      "Assistant Professor in CSE at Karavali Institute of Technology, Mangalore (June 2015 – August 2016)",
      "Computer Science Lecturer at Jyothi P.U. College, Ajekar (June 2012 – August 2013)",
      "Assistant Professor Gd-II at NMAMIT since 08-01-2023"
    ],

    interests: [
      "Machine Learning",
      "Big Data Analytics"
    ],

    publications: [
      "C. S, Prithviraj, A. P. H, R. I S, M. S. K. R and S. S. R, “Smart Locker 2.0: Leveraging IoT and Machine Learning for Secure, User-Friendly Public Storage,” 2025 International Conference on Artificial Intelligence and Data Engineering (AIDE), Nitte, India, 2025, pp. 696–700. DOI: 10.1109/AIDE64228.2025.10987522.",
      "H. A. Pai, N. T. Jyothi, J. V. M. Lal Jeyan, Chandrappa, P. Jain and M. Arvindhan, “Fuzzy Computing Testing and Study Hydroponic Dosing Systems for Rural Indian Subsistence Farmers Using AI and IoT,” 2024 4th International Conference on Technological Advancements in Computational Sciences (ICTACS), Tashkent, Uzbekistan, 2024, pp. 1245–1249. DOI: 10.1109/ICTACS62700.2024.10840826.",
      "“RDI-SD: An Efficient Rice Disease Identification Based on Apache Spark and Deep Learning Technique,” IEEE International Conference on Artificial Intelligence and Data Engineering, NMAMIT, Nitte, December 2022.",
      "“Detection of Breast Cancer Using Machine Learning Algorithms,” International Journal for Research in Applied Science and Engineering Technology, Volume 10, Issue VI, June 2022, ISSN 2321-9653.",
      "“A Novel Approach to Optimize the Performance of Hadoop Framework for Sentiment Analysis,” International Journal of Open Source Software and Processes, Vol. 10, Issue 4, pp. 44–58, Oct-Dec 2019. ISSN 1942-3926, EISSN 1942-3934. DOI: 10.4018/IJOSSP.",
      "“Handwritten Text Recognition System Using Neural Network,” International Journal of Scientific Research in Engineering and Management, ISSN 2582-3930, Volume 4, Issue 7, July 2020."
    ],

    patentsPublished: [
      "Advanced Gesture-Driven Control Architecture for Non-Contact User Interface System, Application No. 202541064896",
      "Automatic Intruder Detection and Alerting System via Email, Application No. 202441050587 A"
    ],

    professionalMemberships: [
      "IEEE",
      "ACM"
    ],

    subjectsTeaching: [
      "Data Structures",
      "Cyber Security",
      "Design and Analysis of Algorithms",
      "Python",
      "Business Intelligence",
      "Big Data",
      "Storage Area Network",
      "C Programming",
      "Unix Shell and System Programming"
    ]
  }

  },
  {
      id: 15,
  name: "Dr. Shabari Shedthi B",
  designation: "Associate Professor",
  specialization: "Artificial Intelligence, Machine Learning, Computer Vision, Data Analytics",
  contact: "shabarishetty@nitte.edu.in",
  image: "shabari.jpeg",
      mapImages:"apj.jpeg",
  buildingPhoto: "cse_building.jpg",
  achievements: "Published multiple SCI/Scopus-indexed journal papers, book chapters, and international conference papers.",
  location: "Apj block 4th floor,Front of system programming lab left from lift",

  qualification: "BE, M.Tech, Ph.D",

  details: {
    qualifications: [
      "BE – RNS Institute of Technology, Bangalore under VTU, Belagavi, 2009",
      "M.Tech – NMAMIT, Nitte (Autonomous under VTU Belgaum), 2013",
      "Ph.D – NMAMIT, Nitte, VTU Belagavi"
    ],

    experience: [
      "Associate Professor at NMAMIT since 01-06-2013"
    ],

    interests: [
      "Artificial Intelligence",
      "Machine Learning",
      "Computer Vision",
      "Data Analytics"
    ],

    publications: [
      "Materials With the Help of Mechanical Properties for Electrical Vehicle Chassis using Machine Learning Methods, Journal of Mines, Metals and Fuels, 2024.",
      "Implementation of Chatbot that Predicts an Illness Dynamically using Machine Learning Techniques, International Journal of Engineering, 2024.",
      "Application and Challenges of Machine Learning Techniques in Mining Engineering and Material Science, Journal of Mines, Metals & Fuels, 2023.",
      "Detection and classification of diseased plant leaf images using hybrid algorithm, Multimedia Tools and Applications, Springer, 2023.",
      "Classification of Arecanut Using Machine Learning Techniques, Journal of Electrical and Computer Engineering, 2023.",
      "Thermal Analysis of Ni-Cu Alloy Nanocomposites Processed by Sand Mold Casting, Advances in Materials Science and Engineering, 2022.",
      "Segmentation of Diseased Leaf Images using Hybrid Clustering Algorithm, International Journal of Advanced Trends in Computer Science and Engineering, 2020.",
      "Identification of Plant Leaf Disease using Machine Learning Techniques, International Journal of Recent Technology and Engineering, 2019.",
      "Development and Implementation of Graphical User Interface for Image Preprocessing using Matlab, International Journal of Computer Applications, 2017.",
      "Classification and Identification of Rice Grains using Neural Networks, International Journal of Innovative Research in Computer and Communication Engineering, 2016.",

      "Book Chapter: Role of Machine Learning in Sentiment Analysis: Trends, Challenges and Future Directions, in Computational Intelligence Methods for Sentiment Analysis in Natural Language Processing, Morgan Kaufmann, ELSEVIER, 2024.",

      "Brain Tumor Classification and Detection of Position using Deep Learning, International Conference on Artificial Intelligence and Data Engineering (AIDE), Nitte, India, 2025.",
      "A Survey on Innovation in Medical Science using Technology, International Conference on Artificial Intelligence and Data Engineering (AIDE), Nitte, India, 2025.",
      "Video Cartoonization using Whitebox method, American Institute of Physics Conference Series, 2025."
    ],

    professionalMemberships: [
      "Computer Society of India (CSI)",
      "Indian Society for Technical Education (ISTE)"
    ],

    departmentalRoles: [
      "UG Coordinator",
      "Coordinator – Computer Society of India (CSI)",
      "NBA Coordinator",
      "Institute-level first-year timetable coordinator",
      "Member of visiting squad team in ladies hostel"
    ]
  }

  },
  {
      id: 16,
  name: "Dr. Sannidhan M S",
  designation: "Associate Professor",
  specialization: "Deep Learning, Information Security, Generative Adversarial Networks",
  contact: "sannidhan@nitte.edu.in",
  image: "sannidhan.jpeg",
      mapImages:"apj.jpeg",
  achievements: "Distinguished Teacher Award – 2024; Awarded by Nitte University for excellence in teaching, impactful research, and dedicated service.",
  location: "Apj block 2nd floor,front of computer network/java ISL02",

  qualification: "B.E, M.Tech, Ph.D",

  details: {
    qualifications: [
      "Ph.D – 2022",
      "M.Tech – NMAMIT, VTU, 2012",
      "B.E – NMAMIT, VTU, 2009"
    ],

    experience: [
      "Associate Professor at NMAMIT since 04-06-2012",
      "Lecturer at Moodalakatte Institute of Technology (August 2009 – July 2010)"
    ],

    interests: [
      "Deep Learning",
      "Information Security",
      "Generative Adversarial Networks"
    ],

    publications: [
      "Mascarenhas, P. P., Sannidhan, M. S., Pinto, A. J., Camero, D., & Martis, J. E. (2025). Improving acne severity detection: a GAN framework with contour accentuation for image deblurring. Frontiers in Bioinformatics, 5, 1485797.",
      "GiriMurugan, B., Ashvin, T. K., Hemalatha, T., Sk R. H., Sannidhan, M. S., & Umaya, S. S. (2025). Optimization of Healthcare Service Delivery Using Deep Genetic Algorithm. Informing Science, 28, 3.",
      "Sannidhan, M. S., Martis, J. E., Pallavi, K. N., Ravi, V., Gururaj, H. L., & Alahmadi, T. J. (2024). Genetic algorithms and deep learning for unique facial landmark-based key generation. Computers and Electrical Engineering, 118, 109427.",
      "Martis, J. E., MS, S., Mutawa, A. M., & Murugappan, M. (2024). Novel Hybrid Quantum Architecture-Based Lung Cancer Detection Using Chest Radiograph and CT Images. Bioengineering, 11(8), 799.",
      "Martis, J. E., Sannidhan, M. S., Pratheeksha Hegde, N., & Sadananda, L. (2024). Precision sketching with de-aging networks in forensics. Frontiers in Signal Processing, 4, 1355573.",
      "MS, S., Martis, J. E., Krivic, S., KB, S., & Nazareth, P. A swarm-optimized microbial colony counter. Expert Systems, e13510.",
      "Martis, J. E., Shetty, S. M., Pradhan, M. R., Desai, U., & Acharya, B. (2023). Text-to-Sketch Synthesis via Adversarial Network. Computers, Materials & Continua, 76(1).",
      "Sannidhan, M. S., Martis, J. E., Nayak, R. S., Aithal, S. K., & Sudeepa, K. B. (2023). Detection of antibiotic constituent in Aspergillus flavus using Quantum Convolutional Neural Network. International Journal of E-Health and Medical Communications (IJEHMC), 14(1), 1–26. (SCI Indexed)",
      "Salins, R. D., G A. P., Martis, J. E., & Sannidhan, M. S. (2023). A novel skin and mole pattern identification using deep residual pooling network (DRPN). International Journal of Intelligent Engineering and Systems, 16(3), 667–676. https://doi.org/10.22266/ijies2023.0630.53 (Q2)",
      "Martis, J. E., Sannidhan, M. S., Aravinda, C. V., & Balasubramani, R. (2023). Car damage assessment recommendation system using neural networks. Materials Today: Proceedings.",
      "Sannidhan, M.S., Prabhu, G.A., Chaitra, K.M., et al. Performance enhancement of generative adversarial network for photograph–sketch identification. Soft Computing (2021). https://doi.org/10.1007/s00500-021-05700-w (Q2, SCI Indexed)"
    ],

    professionalMemberships: [
      "ISTE"
    ],

    departmentalRoles: [
      "Time Table Coordinator",
      "Department Alumni Coordinator"
    ],

    subjectsTeaching: [
      "Logic Design",
      "Software Engineering",
      "Computer Organization & Architecture",
      "Computer Concepts and C Programming",
      "Advanced Computer Architecture",
      "Object Oriented Programming using C++",
      "Unix & Shell Programming",
      "Computer Graphics using OpenGL",
      "Data Structures",
      "Digital System Design",
      "Programming with Java",
      "Compiler Design",
      "Python Programming",
      "Wireless Networks using NS2 (M.Tech)"
    ]
  }

  },
  {
      id: 17,
  name: "Dr. Pallavi K N",
  designation: "Associate Professor",
  specialization: "Machine Learning, Deep Learning, Network Security",
  contact: "pallavi@nitte.edu.in",
  image: "pallavi.jpeg",
      mapImages:"apj.jpeg",
  achievements: "Published multiple national and international papers; Published Indian and Australian patents.",
  location: "apj 4th floor,front of system programming lab",

  qualification: "BE, M.Tech, Ph.D",

  details: {
    qualifications: [
      "BE – KVG College of Engineering, VTU Belgaum, 2005",
      "M.Tech – NMAMIT, Nitte, VTU Belgaum, 2008",
      "Ph.D – VVCE, Mysore, VTU Belgaum"
    ],

    experience: [
      "Associate Professor at NMAMIT since 04-08-2008"
    ],

    interests: [
      "Machine Learning",
      "Deep Learning",
      "Network Security"
    ],

    publications: [
      "S. D. Suresh, Pallavi K N, “Radar Data Mining,” National Conference on Modern Emerging Technologies, NMAMIT, Nitte, April 2008.",
      "Asmita Poojari, Pallavi K N, Dr. Ganesh Aithal, Kiran Kumar V G, “An Approach Image Encryption based on Pixel Shuffling and Substitution Method,” International Conference on Emerging Trends in Engineering (ICETE-2013), NMAMIT, Nitte, May 2013.",
      "Abdul Majeed K. M, Pallavi K. N, Tanvir Habib Sardar, “Feature Subset Selection for High Dimensional Data with Domain Analysis using Semantic Mining,” IOSR Journal of Computer Engineering, ISSN: 2278-0661, Volume 16, Issue 5, Ver. I (Sep–Oct 2014), pp. 108–111.",
      "Nimitha Rai D, Pallavi K N, “ERP System Integrated with Cloud Services for Small and Medium Business in India,” International Journal of Advanced Research in Computer Science and Software Engineering, Volume 4, Issue 12, December 2014.",
      "Pallavi K N, Anvitha, “Performance Comparison of Steady State Heat Conduction using MPI, OpenMP and Hybrid MPI-OpenMP,” International Journal of Innovative Research in Science, Engineering and Technology, Vol. 5, Special Issue 9, May 2016.",
      "Pallavi K N, Dr. Ravikumar V, Chaithra B M, “Smart Waste Management using Internet of Things: A Survey,” International Conference on I-SMAC (IoT in Social, Mobile, Analytics and Cloud)-2017, SCAD Institute of Technology, Palladam, Tamil Nadu, 10–11 February 2017.",
      "Pallavi K N, Dr. Ravikumar V, Chaithra B M, “Study and Implementation of Protocol Standards in Wireless Mesh Networks for Health Care Applications using Contiki OS.”"
    ],

    patentsPublished: [
      "Pallavi K N, Dhanush Ghate, “Agricultural Management System,” Indian Patent, Patent Number: 202441098236 A, 20 December 2024.",
      "Pallavi K N, Asmita Poojari, Jyothi Shetty, Sharada U Shenoy, “Intelligent Safe Home System for the Elderly People,” Innovation Australian Patent, Patent Number: 2020104377, 29 December 2020."
    ],

    professionalMemberships: [
      "ISTE"
    ],

    departmentalRoles: [
      "Project Coordinator",
      "IEI Coordinator",
      "ISTE Coordinator",
      "IQAC Coordinator",
      "NBA",
      "NAAC"
    ],

    subjectsTeaching: [
      "Digital System Design",
      "Data Structures",
      "Compiler Design",
      "Object Oriented Programming with C++",
      "Operations Research",
      "Computer Concepts and C Programming",
      "Design and Analysis of Algorithms",
      "Finite Automata and Formal Languages",
      "Cryptography and Network Security",
      "Programming with Java",
      "Introduction to Internet of Things"
    ]
  }

  },
  {
      id: 18,
  name: "Dr. Sudeepa K B",
  designation: "Associate Professor",
  specialization: "Network Security, Pattern Recognition",
  contact: "sudeepa@nitte.edu.in",
  image: "sudeepa.jpeg",
      mapImages:"apj.jpeg",
  achievements: "Published multiple national and international conference papers; Best paper award at ICCTCSE 2014.",
  location: "APJ block 3rd floor",

  qualification: "BE, ME, Ph.D",

  details: {
    qualifications: [
      "Ph.D – VTU, ME – UVCE, Bangalore University, 2018",
      "M.E – 2009",
      "B.E – ACE, Bhatkal, VTU, 2002"
    ],

    experience: [
      "11 years of teaching experience",
      "Associate Professor at NMAMIT since 01-07-2014"
    ],

    interests: [
      "Network Security",
      "Pattern Recognition"
    ],

    publications: [
      "Raghunandan Rao, Sudeepa K B and Ganesh Aithal (2013). “Secure Audio Encryption for Online Application,” National Conference FAIST13, Raja Rajeswari College of Engineering, Bangalore, May 2013.",
      "Ranjan Kumar, Sudeepa K B and Ganesh Aithal (2013). “A New Visual Cryptographic Technique Using LSB, Mixed Key Generation and Residue Number System,” National Conference FAIST13, Raja Rajeswari College of Engineering, Bangalore, May 2013.",

      "Raghunandan Rao, Sudeepa K B and Ganesh Aithal (2013). “Secure Audio Encryption Using Transposition and Multiplicative Non-Binary System,” International Conference on Emerging Trends in Engineering (ICETE-13), NMAMIT, Nitte, May 2013.",
      "Sudeepa K B, Sagar and Ganesh Aithal (2014). “Image Security Based on Residue Number System Using Maximum Length Non-Binary Sequence,” International Conference on Current Trends in Computer Science and Engineering (ICCTCSE 2014). Awarded Best Paper.",
      "Sudeepa K B and Karthik (2015). “Region Based Visual Cryptography Scheme for Color Images,” International Conference on Computer Communication and Networks (i3CN-15), CIT Ponnampet, May 2015.",
      "Sudeepa K B, Raju K, Ranjan and Ganesh Aithal (2015). “A New Approach for Video Steganography Based on Randomization and Parallelization,” International Conference on Information Security and Privacy (ICISP 2015), Nagpur, 11–12 December 2015, published in Elsevier Procedia Computer Science."
    ],

    professionalMemberships: [
      "ISTE Member"
    ],

    departmentalRoles: [
      "Course Coordinator",
      "Student Monitoring Coordinator"
    ],

    subjectsTeaching: [
      "Object Oriented Programming with C++",
      "Database Management System",
      "Software Engineering",
      "Computer Network",
      "Cryptography and Network Security",
      "Programming with Java",
      "Analysis and Design of Algorithms"
    ]
  }

  },
  {
     id: 19,
  name: "Dr. Raju K",
  designation: "Associate Professor",
  specialization: "Computer Architecture, Parallel Computing",
  contact: "rajuk@nitte.edu.in",
  image: "raju.jpeg",
      mapImages:"apj.jpeg",
  achievements: "Best Paper Award at ICSCI-2008; Multiple recognitions for contributions to EXPRO events and faculty development programs.",
  location: "APJ block 3rd floor",

  qualification: "AMIE, M.Tech, Ph.D",

  details: {
    qualifications: [
      "Ph.D – Parallel Computing, VTU Belagavi, NMAMIT Nitte",
      "M.Tech – Computer Engineering, SJCE Mysore, VTU Belagavi, 2007",
      "AMIE – Computer Engineering, IEI (India), Kolkata, 2005"
    ],

    experience: [
      "Associate Professor at NMAMIT since 01-08-2007"
    ],

    interests: [
      "Computer Architecture",
      "Parallel Computing"
    ],

    publications: [
      "Vasudev G. Menon, Raju K., “Performance Analysis of Ray Tracing Based Rendering Using OpenCL,” International Conference on Innovations in Power and Advanced Computing Technologies (i-PACT 2017), VIT Vellore, IEEE, ISBN: 978-1-5090-5682-8/17, 2017.",
      "Sunitha N V, Raju K, Niranjan N Chiplunkar, “Performance Improvement of CUDA Applications by Reducing CPU-GPU Data Transfer Overhead,” ICICCT-2017, REC Coimbatore, IEEE, ISBN: 978-1-5090-5297-4/17, 2017.",
      "Sudeepa K.B., Raju K., Sannidhan M. S., Abheer Bhandary, “Maximum Period Word Oriented Non-Binary Key Sequence Generation and its Application in Image Encryption/Decryption,” IEEE International Conference on Emerging Technological Trends (ICETT 2016), BMCE Kollam, Kerala, 21 October 2016.",
      "Luibaiba Muhammad Kunhi, Raju K., Niranjan N Chiplunkar, “Performance Analysis of Protein Structure Clustering Techniques and CUDA Implementation of RMSD Computation,” IEEE DISCOVER 2016, NITK Surathkal, 13–14 August 2016.",
      "Luibaiba Muhammad Kunhi, Raju K., “An Approach for Clustering Protein Structure,” ICETE 2016, 12–13 May 2016, NMAMIT Nitte.",
      "Shehanaz, Raju K., “An Approach to Avoid Weak RSA Key Usage,” ICETE 2016, 12–13 May 2016, NMAMIT Nitte.",
      "Sudeepa K.B., Raju K., Ranjan Kumar H.S., Ganesh Aithal, “A New Approach for Video Steganography Based on Randomization and Parallelization,” ICISP 2015, G.H. Raisoni College of Engineering, Nagpur, 11–12 December 2015.",
      "Sahana Karanth, Raju K., Niranjan N Chiplunkar, “Experimental Evaluation of Effects of Thread Distribution on GPU,” ICETE-15, NMAMIT Nitte, 8–9 May 2015.",
      "Raju K., Niranjan N Chiplunkar, Sahana Karanth, “Multithreaded Implementation of Data Intensive Applications with Overlapped I/O and Computation,” National Conference on Parallel Computing Technologies, CDAC Bangalore, IEEE, DOI: 10.1109/PARCOMPTECH.2015.7084523, ISBN: 978-1-4799-6916-6.",
      "Guruprasad M.S., Raju K., Nagesh H.R., “Novel Approaches for Performance Optimization of Hadoop Multimode Cluster Architecture,” International Conference on Emerging Research in Computing, Information, Communication and Applications, NMIT Bangalore, Elsevier Publications, ISBN: 9789351072607."
    ],

    professionalMemberships: [
      "IEI – AMIE (Membership No: AM128982)"
    ],

    departmentalRoles: [
      "System Administrator for NMAMIT"
    ],

    subjectsTeaching: [
      "C",
      "C++",
      "Computer Organization and Architecture",
      "Advanced Computer Architecture",
      "Parallel Computer Architecture",
      "GPU Programming with CUDA",
      "Multicore Architecture and Programming",
      "Compiler Design",
      "Operating Systems",
      "Systems Programming",
      "Distributed Operating System",
      "Object Oriented Modelling and Design",
      "Design and Analysis of Algorithms"
    ],

    otherAchievements: [
      "Best Paper Award for 'Automatic extraction of date courtesy Amount from Indian Bank cheque images for cheque processing system' at ICSCI-2008.",
      "Received appreciation for contribution as co-coordinator for EXPRO 2015, 2016, and 2017.",
      "Certificate of Appreciation from Dean (R&D) for role in Workshop on Research Methodologies and LaTeX, 2–4 September 2016.",
      "Certificate of Appreciation for contribution to FDP on Recent Trends in Multimedia and Security, 18–20 February 2017."
    ]
  }

  },
  {
      id: 20,
  name: "Dr. Venkatramana Bhat P",
  designation: "Professor",
  specialization: "DBMS, Data Structures and Algorithms, Data Communication, Wireless Sensor Networks",
  contact: "pv.bhat@nitte.edu.in",
  image: "venkataram.jpeg",
      mapImages:"cv.jpeg",
  achievements: "Best Project of the Year 2020 (KSCST); Best paper award in IJCNWMC 2014; Reviewer for ICERECT-2018; Resource person in FDPs; Session chair in international conferences.",
  location: "CV Raman block 4th floor",

  qualification: "B.E, M.Tech, Ph.D",

  details: {
    qualifications: [
      "Ph.D – Manipal University, 2015, Thesis: Data Communication in Large Scale Mobile Sensor Networks",
      "M.Tech – Computer Science and Engineering, MIT Manipal, 1997",
      "B.E – Electrical & Electronics Engineering, MCE Hassan, 1985"
    ],

    experience: [
      "Professor & HoD, MITE Moodbidri (July 2017 – December 2021)",
      "Professor, MITE Moodbidri (June 2015 – June 2017)",
      "Vice Principal & HoD, VCET Puttur (July 2004 – May 2015)",
      "Professor & HoD, PACE Mangalore (January 2004 – June 2004)",
      "Assistant Professor & HoD, PACE Mangalore (October 2000 – December 2003)",
      "Principal, SNM Polytechnic Moodbidri (May 1999 – September 2000)",
      "Vice Principal & HoD CSE, SNM Polytechnic Moodbidri (September 1997 – April 1999)",
      "HoD E&C, SNM Polytechnic Moodbidri (September 1989 – August 1997)",
      "Lecturer/HoD, VPT Puttur (August 1987 – March 1989)",
      "Lecturer, SNS Polytechnic Sunkadakatte (October 1986 – July 1987)"
    ],

    interests: [
      "Database Management Systems",
      "Data Structures and Algorithms",
      "Data Communication & Computer Networks",
      "Wireless Sensor Networks"
    ],

    publications: [
      "Research publications span domains such as wireless sensor networks, mobile computing, and data communication, with multiple conference and journal contributions."
    ],

    researchFunding: [
      "Completed VGST-funded project 'Technology Aided Agriculture Optimization' worth 40 Lakhs."
    ],

    professionalMemberships: [
      "Board of Studies Member, VTU (2019–2022)"
    ],

    departmentalRoles: [
      "Professor, Department of CSE"
    ],

    achievementsExtended: [
      "Best Project of the Year 2020 by KSCST for project 'Generation of Photo Realistic Images using GAN and SPADE'.",
      "Reviewer for ICERECT-2018 at PES College of Engineering, Mandya.",
      "Resource person for FDP on Application of Data Structures at AIT Chikkamagaluru in 2016.",
      "Session chair at International Conference on Information & Communication Technologies, PESITM Shivamogga, 2014.",
      "Best Paper Award for article in IJCNWMC (TJPRC Pvt. Ltd.), 2014."
    ],

    subjectsTeaching: [
      "Data Structures and Applications",
      "Design and Analysis of Algorithms",
      "Database Management Systems",
      "Advanced Computer Architecture",
      "Advanced DBMS",
      "Computer Concepts & C Programming",
      "Advanced Microprocessors",
      "Software Engineering",
      "OOP with C++",
      "Unix System Programming",
      "System Software & Compiler"
    ],

    otherDetails: [
      "Attended/Conducted 15 Workshops, FDPs, SDPs, STTPs.",
      "Guiding 3 Ph.D Research Scholars under VTU.",
      "Guided over 30 B.E projects and 3 M.Tech projects."
    ]
  }

  },
  {
      id: 21,
  name: "Dr. Sarika Hegde",
  designation: "Professor",
  specialization: "Machine Learning, Artificial Intelligence, Data Science, Speech/Audio Processing, Speech Recognition, Voice Disorder Classification",
  contact: "sarika.hegde@nitte.edu.in",
  image: "sarika.jpeg",
        mapImages:"cv.jpeg",

  achievements: "Supervised 4 Ph.D candidates; Coordinator for VGST-funded lab on Automatic Natural Language Processing and Speech Disorder Studies.",
  location: "CV Raman block 4th floor",

  qualification: "B.E, M.Tech, Ph.D",

  details: {
    qualifications: [
      "Ph.D",
      "M.Tech – Computer Science and Engineering, NMAMIT Nitte, VTU, 2007",
      "B.E – Information Science, NMAMIT Nitte, VTU, 2003"
    ],

    experience: [
      "Professor at NMAMIT since 01-09-2003"
    ],

    interests: [
      "Machine Learning",
      "Artificial Intelligence",
      "Data Science",
      "Speech/Audio Processing Applications",
      "Speech Recognition",
      "Voice Disorder Classification"
    ],

    publications: [
      "Hegde, Sarika, et al. “A Survey on Machine Learning Approaches for Automatic Detection of Voice Disorders,” Journal of Voice, 33(6), 2019, 947-e11.",
      "Hegde, S. “Comparison of Read and Spontaneous Speech in Children using Deep Learning,” International Conference on Inventive Computation Technologies (ICICT), IEEE, 2025.",
      "Kanchan, J., Ananya, H. N., Anoksha, N. A., Hegde, S. “Deep Learning Model for Detecting the Presence of Neurological Conditions in MRI and CT Scans,” ICRAIS 2024, IEEE.",
      "Pai, P. P., Hegde, S. “Early Detection of Pneumonia using Deep Learning Approach,” International Symposium on Artificial Intelligence, Springer, 2022.",
      "Rao, S. B., Hegde, S., Shetty, S. “Study on Automatic Speech Therapy System for Patients,” International Conference on Artificial Intelligence and Data Engineering, Springer, 2019.",
      "Shetty, S., Hegde, S. “Automatic Classification of Carnatic Music Instruments using MFCC and LPC,” ICDMAI 2019, Springer."
    ],

    professionalMemberships: [
      "Computer Society of India (CSI)"
    ],

    departmentalRoles: [
      "NBA Coordinator"
    ],

    academicProfiles: [
      "SCOPUS Author ID: 57210975004",
      "Google Scholar: https://scholar.google.com/citations?user=53iGFFkAAAAJ&hl=en"
    ],

    phdGuidance: [
      "Ph.D Candidates Supervised: 4"
    ],

    subjectsTeaching: [
      "Computer Organization & Architecture",
      "Design and Analysis of Algorithms",
      "Machine Learning",
      "Introduction to Data Science",
      "Programming in Java"
    ],

    otherDetails: [
      "Coordinator for the lab 'Center of Innovation for Studies on Automatic Natural Language Processing and Speech Disorder Problems in Kannada Language', funded by VGST, Government of Karnataka."
    ]
  }

  },
  {
  id: 22,
  name: "Dr. Anisha P Rodrigues",
  designation: "Associate Professor",
  specialization: "Natural Language Processing, Artificial Intelligence, Machine Learning, Big Data Analytics, Image Processing, Cyber Security",
  contact: "anishapr@nitte.edu.in",
  image: "anisha.jpeg",
      mapImages:"apj.jpeg",

  achievements: "Multiple Best Paper Awards (2015–2025); Recognized research output in IEEE Access, Wiley, Springer, Elsevier, and SCI-indexed journals; Guided award-winning M.Tech projects.",
  location: "APJ block front of LH309 ",

  qualification: "B.E, M.Tech, Ph.D",

  details: {

    experience: [
      "Associate Professor, Department of CSE, NMAMIT Nitte (June 2012 – Present)",
      "Lecturer, Department of E&E, NMAMIT Nitte (March 2009 – July 2010)",
      "Software Engineer, Sony India Pvt. Ltd., Bangalore (December 2007 – February 2009)",
      "Lecturer, Shree Devi Institute of Technology, Kenjar (August 2007 – November 2007)",
      "Assistant Lecturer, Department of IT, NITK Surathkal (July 2006 – May 2007)"
    ],

    qualifications: [
      "Ph.D",
      "M.Tech – Computer Science and Engineering, NMAMIT Nitte, VTU, 2007",
      "B.E – Information Science, NMAMIT Nitte, VTU, 2003"
    ],

    interests: [
      "Natural Language Processing",
      "Artificial Intelligence",
      "Machine Learning",
      "Big Data Analytics",
      "Image Processing",
      "Cyber Security"
    ],

    achievementsExtended: [
      "Best Paper Award – 'Local Language Handwritten Character Recognition', IEEE AIDE 2025, NMAMIT.",
      "Best Paper Award – 'Video Anomaly Detection', ICRAIS 2024, MIT Manipal.",
      "Cogent Engineering Best Paper Award (Taylor & Francis) for ‘Real-time Twitter Data Analysis using Hadoop Ecosystem’, 2017–2018.",
      "II Place – M.Tech Project Exhibition 2018 for project ‘Sentiment Analysis of Real-Time Twitter Data using Big Data Approach’.",
      "Best Paper Award – 'Blind Forgery Detection using Passive Approach', IEINITTE 2017.",
      "Best Paper Award – 'Interceptor – A Vehicle Surveillance System', Jnanasangama 2015, VCET Puttur."
    ],

    publications: [
      "‘Multi-Modal Comparative Analysis on Audio Dub Detection Using Artificial Intelligence’, IEEE Access, 2025, Impact Factor 3.6, DOI: 10.1109/ACCESS.2025.3591306.",
      "‘Brain Tumour Detection Using VGG-Based Feature Extraction With Modified DarkNet-53 Model’, International Journal of Biomedical Imaging (Wiley), 2025, DOI: https://doi.org/10.1155/ijbi/5535505.",
      "‘Predictive Modelling of Pavement Quality Fibre-Reinforced Alkali-Activated Nano-Concrete Mixes through AI’, Studia Geotechnica et Mechanica, 2025.",
      "‘Exponentially Carpet Weaving Optimization Enabled GoogleNet for Melanoma Classification’, JISEM, IADITI, 2025.",
      "‘Intelligent Models for Compressive Strength of Geopolymer Pervious Concrete’, Studia Geotechnica et Mechanica, 2024 (Two publications).",
      "‘Multi-modal Comparative Analysis on Execution of Phishing Detection using AI’, IEEE Access, 2024.",
      "‘Flamingo Search Sailfish Optimizer Based SqueezeNet for Detection of Breast Cancer’, Cancer Investigation Journal, Taylor & Francis, 2024.",
      "‘Severity of Lung Infection Identification using Optimization-enabled Deep Learning with IoT’, Multimedia Systems, Springer, 2024.",
      "‘Tulu Language Text Recognition and Translation’, IEEE Access, 2024.",
      "‘Comparative Analysis of ML Techniques in Prediction of Structural Concrete Strength’, Materials Today: Proceedings, Elsevier, 2023.",
      "‘Smart Modelling System for Alkali-Activated Concrete Pavements using ML’, Asian Journal of Civil Engineering, 2023.",
      "‘TAKEN: A Traffic Knowledge-Based Navigation System for Autonomous Vehicles’, Sensors (MDPI), 2023."
    ],

    projectGuidance: [
      "B.E Projects: 15",
      "M.Tech Projects: 10",
      "Ph.D Projects Supervised: 3"
    ],

    subjectsTeaching: [
      "Discrete Mathematical Structures",
      "Logic Design",
      "Design and Analysis of Algorithms",
      "Computer Organization",
      "Electronic Circuits",
      "Digital Signal Processing",
      "Compiler Design",
      "Microprocessors and Peripherals",
      "Java and Internet Technologies",
      "Advanced DBMS",
      "Data Mining and Data Warehousing",
      "Big Data Analytics",
      "Virtualization and Cloud Computing",
      "Python Programming",
      "Natural Language Processing",
      "Business Intelligence",
      "Object Oriented Modeling and Design"
    ],

    otherDetails: [
      "Best Paper Awards at IEINITTE 2017 and Jnanasangama 2015.",
      "Resource Person – FDP on NLP and ML, NMAMIT Nitte (2017).",
      "Conducted Training Program: Data Mining and Analysis using R, NMAMIT (2017).",
      "Resource Person – Data Analytics with R workshop, ISTE Chapter, NMAMIT (2016).",
      "Attended ‘Enhancing Information Technology Education (EITE-2017)’ Workshop, NIT Goa.",
      "Infosys FDP – Big Data and Analytics, 2016."
    ]
  }


  },
  {
      id: 23,
  name: "Dr. Asmita Poojary",
  designation: "Assistant Professor Gd-III",
  specialization: "Cryptography, Network Security, Machine Learning, Big Data Analytics",
  contact: "asmitapoojari@nitte.edu.in",
  image: "asmita.jpeg",
      mapImages:"cv.jpeg",

  achievements: "Published extensively in reputed journals including Springer, Elsevier, and IEI Series B; Filed multiple patents in cryptography and intelligent security systems.",
  location:  "CV Raman block 4th floor",

  qualification: "B.E, M.Tech, Ph.D",

  details: {

    qualifications: [
      "Ph.D",
      "M.Tech – Computer Science & Engineering, VTU Belgaum, 2013",
      "B.E – Computer Science & Engineering, VTU Belgaum, 2009"
    ],

    experience: [
      "Assistant Professor Gd-III, NMAMIT Nitte (2010 – Present)",
      "Assistant Lecturer, Department of Computer Science & Engineering, NITK Surathkal (March 2010 – May 2010)"
    ],

    interests: [
      "Cryptography and Network Security",
      "Machine Learning",
      "Big Data Analytics"
    ],

    publications: [
      "Prioritize Threat Alerts Based on False Positives Qualifiers Provided by Multiple AI Models Using Evolutionary Computation and Reinforcement Learning, Journal of the Institution of Engineers India Series B, 2025.",
      "Design, Implementation and Analysis of HIBRI Cipher on IoT Platforms, Journal of the Institution of Engineers India Series B, 2024.",
      "A Unified Approach Toward Security Audit and Compliance in Cloud Computing, Journal of the Institution of Engineers India Series B, 2024.",
      "A Novel Deep Learning Technique for Detection of Violent Content in Videos, International Journal of Intelligent Systems and Applications in Engineering, 2023.",
      "FPGA implementation of novel lightweight MBRISI cipher, Journal of Ambient Intelligence and Humanized Computing, 2023.",
      "FPGA implementation of random number generator using LFSR and scrambling algorithm for lightweight cryptography, International Journal of Applied Science and Engineering, 2021.",
      "A comparative analysis of symmetric lightweight block ciphers, Advances in Intelligent Systems and Computing, 2019.",
      "Video Cartoonization using White Box Method, AIDE 2025.",
      "A Survey on Innovation in Medical Science using Technology, AIDE 2025.",
      "Comprehensive Deep Learning Framework For Diabetic Retinopathy, AIDE 2025.",
      "Design and Implementation of Light Weight Cryptography Using Spartan-6 FPGA, ICRAIS 2024.",
      "Enhancing Arecanut Farming Profits through Technological Advancements, ICMCSI 2024.",
      "Smart Watering System Using MQTT Protocol in IoT, Advances in Intelligent Systems and Computing, 2021.",
      "Implementation of lightweight cryptographic algorithms in FPGA, CCUBE 2017."
    ],

    patents: [
      "Driver Drowsiness Detection and Monitoring System, Publication Date: 10/01/2025, IPR India.",
      "System for Hardware Acceleration for Embedded Flash Memory Based on Machine Learning, Indian Patent, 7 May 2021."
    ],

    subjectsTeaching: [
      "Data Structures",
      "Algorithms",
      "Compiler Design",
      "Programming in C++",
      "Operations Research",
      "Cryptography and Network Security"
    ]
  }

  },
  {
    id: 24,
name: "Ms. Joylin Priya Pinto",
designation: "Assistant Professor Gd-I",
specialization: "Data Mining, Natural Language Processing, Deep Learning",
contact: "joylinpriya@nitte.edu.in",
image: "priya.jpeg",
    mapImages:"cv.jpeg",

achievements: "Published research in reputed international journals and conferences; active contributor to academic coordination and skill development initiatives.",
location: "CV Raman 3rd floor",
qualification: "AMIE, M.Tech, Ph.D Pursuing",

details: {

  qualifications: [
    "Ph.D – Pursuing",
    "M.Tech – NMAM Institute of Technology, Nitte, 2019",
    "AMIE – Computer Engineering, The Institution of Engineers (India), Kolkata, 2016"
  ],

  experience: [
    "Assistant Professor Gd-I at NMAMIT, Nitte (2009 – Present)"
  ],

  interests: [
    "Data Mining",
    "Natural Language Processing",
    "Deep Learning"
  ],

  publications: [
    "Anchan A., Manasa G.R., Pinto J.P., Gender based Real Time Vocal Emotion Detection, International Journal of Intelligent Systems and Applications in Engineering, 2024, 12(3s), pp. 282–289",
    "Joylin Priya Pinto, Deependra Hebbar, Enhancing Web Application Security Using an Automated Vulnerability Scanner, Neural Nexus: Navigating the Frontiers of Advanced Intelligence Networks, 2025",
    "Pinto J.P., Kelur S., Shetty J., Iris Flower Species Identification Using Machine Learning Approach, 2018 4th International Conference for Convergence in Technology (I2CT), 2018",
    "Pinto J.P., Holla A.K., Murugan A., Raif A., Arote A., Enhancing Emotion Recognition Through Deep Learning by Incorporating Age and Gender Factors, AIP Conference Proceedings, 2025, 3278(1)",
    "Santhosh T., Manasa G.R., Hemashree H.C., Nargis T., Pinto J.P., Revolutionizing Public Transportation: Aadhaar-Enabled Smart Ticketing for Seamless Travel Experiences, INCOFT 2023",
    "Anchan A., Ramachandraswamy M.G., Pinto J.P., Predictive Modeling of PM2.5 Using Ensemble Methods, AIP Conference Proceedings, 2025, 3278(1)"
  ],

  patents: [
    "Method for Automated Feature Engineering in Machine Learning Pipelines, Publication Date: 23/08/2024"
  ],

  subjectsTeaching: [
    "C Programming",
    "Data Structures",
    "C++",
    "Internet & Web Programming",
    "Object Oriented Programming",
    "Unix Programming",
    "IT Skills",
    "Front End Development",
    "Employability Skill Development",
    "Python Programming"
  ]
}

  }
];

/* Helper function to get actual name without title */
function getActualName(fullName) {
  return fullName.replace(/^(Dr\.|Mr\.|Ms\.|Mrs\.|Prof\.)\s*/i, '').trim();
}

document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("searchInput");
  if (searchInput) {
    searchInput.addEventListener("input", () => filterFaculty());
  }
  // Populate filter submenus
  populateDesignationFilter();
  populateQualificationFilter();
  populateAlphabetFilter();
  // Display all faculty initially
  displayFaculty(facultyList);
});

/* =====================================================
   TOGGLE FILTER PANEL
===================================================== */
function toggleFilterPanel() {
  const panel = document.getElementById("filterPanel");
  panel.classList.toggle("active");
}

// Close filter panel when clicking outside
document.addEventListener("click", (e) => {
  const panel = document.getElementById("filterPanel");
  const toggleBtn = document.querySelector(".filter-toggle-btn");
 
  if (panel && toggleBtn &&
      !panel.contains(e.target) &&
      !toggleBtn.contains(e.target) &&
      panel.classList.contains("active")) {
    panel.classList.remove("active");
  }
});

/* =====================================================
   POPULATE FILTER SUBMENUS
===================================================== */
function populateDesignationFilter() {
  const container = document.getElementById("designation-submenu");
  if (!container) return;
 
  const designations = [...new Set(facultyList.map(f => f.designation))].sort();
  container.innerHTML = "";
  designations.forEach(des => {
    const div = document.createElement("div");
    div.textContent = des;
    div.onclick = () => filterByDesignation(des);
    container.appendChild(div);
  });
}

function populateQualificationFilter() {
  const container = document.getElementById("qualification-submenu");
  if (!container) return;
 
  const qualifications = [...new Set(facultyList.map(f => f.qualification))].sort();
  container.innerHTML = "";
  qualifications.forEach(qual => {
    const div = document.createElement("div");
    div.textContent = qual;
    div.onclick = () => filterByQualification(qual);
    container.appendChild(div);
  });
}

function populateAlphabetFilter() {
  const container = document.getElementById("alphabet-submenu");
  if (!container) return;
 
  container.innerHTML = "";
  "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").forEach(letter => {
    const div = document.createElement("div");
    div.textContent = letter;
    div.onclick = () => filterByAlphabet(letter);
    container.appendChild(div);
  });
}

/* =====================================================
   TOGGLE FILTER GROUP
===================================================== */
function toggleFilterGroup(type) {
  const allContents = document.querySelectorAll(".filter-group-content");
  const allHeaders = document.querySelectorAll(".filter-group-header");
  const targetContent = document.getElementById(`${type}-submenu`);
  const targetHeader = targetContent.previousElementSibling;
 
  // Close all other groups
  allContents.forEach(content => {
    if (content !== targetContent) {
      content.classList.remove("active");
    }
  });
 
  // Remove active class from all headers
  allHeaders.forEach(header => {
    if (header !== targetHeader) {
      header.classList.remove("active");
    }
  });
 
  // Toggle current group
  targetContent.classList.toggle("active");
  targetHeader.classList.toggle("active");
}

/* =====================================================
   DISPLAY FACULTY CARDS
===================================================== */
function displayFaculty(list) {
  const container = document.getElementById("facultyContainer");
  if (!container) return;
  container.innerHTML = "";
  list.forEach((fac) => {
    const card = document.createElement("div");
    card.className = "card";
    const imgSrc = fac.image && fac.image.trim() !== "" ? fac.image : "placeholder.png";
   
    card.innerHTML = `
      <div class="card-inner">
        <div class="card-front">
          <img src="${imgSrc}" alt="${fac.name}" onerror="this.src='placeholder.png'">
          <h3 class="name-text">${fac.name}</h3>
          <p class="designation-text">${fac.designation}</p>
        </div>
        <div class="card-back">
          <h3>${fac.name}</h3>
          <div class="back-actions">
            <button onclick="openReadMode(${fac.id})">Read More</button>
            <button onclick="openMap(${fac.id})">View location</button>
          </div>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
  const info = document.getElementById("resultsInfo");
  if (info)
    info.textContent = `Showing ${list.length} of ${facultyList.length} faculty members`;
}


/* =====================================================
   FILTER FUNCTIONS
===================================================== */
function filterFaculty() {
  const query = (document.getElementById("searchInput")?.value || "").toLowerCase();
  let filtered = facultyList.filter((f) => {
    const actualName = getActualName(f.name).toLowerCase();
    return actualName.includes(query) || f.name.toLowerCase().includes(query);
  });
  displayFaculty(filtered);
}

function filterByDesignation(designation) {
  const filtered = facultyList.filter(f => f.designation === designation);
  displayFaculty(filtered);
  closeFilterPanel();
}

function filterByQualification(qualification) {
  const filtered = facultyList.filter(f => f.qualification === qualification);
  displayFaculty(filtered);
  closeFilterPanel();
}

function filterByAlphabet(letter) {
  const filtered = facultyList.filter(f => {
    const actualName = getActualName(f.name);
    return actualName.toUpperCase().startsWith(letter);
  });
  displayFaculty(filtered);
  closeFilterPanel();
}

function showAllFaculty() {
  displayFaculty(facultyList);
  closeFilterPanel();
}

function closeFilterPanel() {
  const panel = document.getElementById("filterPanel");
  if (panel) {
    panel.classList.remove("active");
  }
 
  // Also close all filter groups
  document.querySelectorAll(".filter-group-content").forEach(content => {
    content.classList.remove("active");
  });
  document.querySelectorAll(".filter-group-header").forEach(header => {
    header.classList.remove("active");
  });
}

/* =====================================================
   MODAL (READ MODE)
===================================================== */
function openReadMode(id) {
  const fac = facultyList.find((f) => f.id === id);
  if (!fac) return alert("Faculty not found.");
  const modal = document.getElementById("facultyModal");
  const body = document.getElementById("modalBody");
  // Helper: create dropdown if content exists
  const maybeDropdown = (title, content) => {
    if (!content) return "";
    if (Array.isArray(content) && content.length === 0) return "";
    return createDropdown(title, content);
  };
  // Use faculty photo or fallback
  const imgSrc = fac.image && fac.image.trim() !== "" ? fac.image : "placeholder.png";
  // Build modal content
  body.innerHTML = `
    <div style="text-align:center;">
      <img src="${imgSrc}" alt="${fac.name}"
           style="width:140px; height:140px; object-fit:cover; border-radius:50%; border:3px solid #003366; margin-bottom:10px;">
    </div>
    <h2 style="color:#003366; text-align:center; font-weight:bold;">${fac.name}</h2>
    ${fac.designation ? `<p style="text-align:center; font-weight:bold; font-size:1.1em; color:#003366;">${fac.designation}</p>` : ""}
    ${fac.contact ? `<p style="text-align:center; font-weight:bold; font-size:1em; color:#003366;">${fac.contact}</p>` : ""}
   
    <hr style="margin:10px 0">
    ${
      fac.details
        ? `
          ${maybeDropdown("Education / Qualifications", fac.details.qualifications)}
          ${maybeDropdown("Experience", fac.details.experience)}
          ${maybeDropdown("Research Interests", fac.details.interests)}
          ${maybeDropdown("Publications", fac.details.publications)}
          ${maybeDropdown("Projects Guided", fac.details.projectsGuided)}
          ${maybeDropdown("Subjects Teaching", fac.details.subjectsTeaching)}
          ${maybeDropdown("Professional Memberships", fac.details.professionalMemberships)}
          ${maybeDropdown("Awards", fac.details.awards)}
          ${maybeDropdown("Patents", fac.details.patents)}
          ${maybeDropdown("Patents & Others", fac.details.patentsAndOthers)}
          ${maybeDropdown("Research Funding", fac.details.researchFunding)}
          ${maybeDropdown("Departmental Responsibilities", fac.details.departmentalResponsibilities)}
        `
        : ""
    }
    ${maybeDropdown("Achievements", fac.achievements)}
  `;
  modal.style.display = "flex";
}

function createDropdown(title, items) {
  // Handle both string and array types
  let itemsArray = items;
  if (typeof items === 'string') {
    itemsArray = [items];
  }
 
  const list = itemsArray.map((i) => `<li>${i}</li>`).join("");
  return `
    <div class="dropdown-section">
      <div class="dropdown-header" onclick="toggleDropdown(this)">${title}</div>
      <div class="dropdown-body"><ul>${list}</ul></div>
    </div>
  `;
}

function toggleDropdown(header) {
  const body = header.nextElementSibling;
  body.classList.toggle("open");
}

function closeModal() {
  document.getElementById("facultyModal").style.display = "none";
}

window.onclick = function (e) {
  const modal = document.getElementById("facultyModal");
  if (e.target === modal) modal.style.display = "none";
};

/* =====================================================
   VIEW MAP REDIRECT
===================================================== */
function openMap(id) {
  const faculty = facultyList.find(f => f.id === id);
  if (!faculty) return alert("Faculty not found.");

  const modal = document.getElementById("facultyModal");
  const modalBody = document.getElementById("modalBody");
  
  // Use mapImages if available, otherwise fallback to a default map image
  const mapImageSrc = faculty.mapImages && faculty.mapImages.trim() !== "" 
    ? faculty.mapImages 
    : "default_building.png";
  
  modalBody.innerHTML = `
    <div style="text-align:center;">
      <h2 style="color:#003366; font-weight:bold;">${faculty.name}</h2>
      <p><strong>Designation:</strong> ${faculty.designation}</p>
      <p><strong>Location:</strong> ${faculty.location}</p>
      <img src="${mapImageSrc}" alt="${faculty.location}" class="map-photo" 
           style="width:100%; max-width:600px; margin:20px auto; display:block; border-radius:8px;"
           onerror="this.src='default_building.png'">
    </div>
  `;

  modal.style.display = "flex";
}