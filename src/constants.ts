import { WardrobeItem, Outfit, User } from './types';

export const MOCK_USER: User = {
  name: "Julian Vane",
  email: "julian@atelier.com",
  memberSince: "October 2023",
  role: "Premium Collector",
  avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCXt6O2sc_cJfgpH_05z7G6Sby-R8Qh7nwMqIMnJrU4I3eLUAvQa5Q23H1B_hl81WT9DnPVI9Y6zWqAI5j4a9_IHQFKR8pvb6hPTG6x_1vhr2IrDJfGIZu9u_qiVzUvKq0XXpdcRg7BOMAGmzt3AxbRJWrPFHwWQo4ZAqDWNiy5_J5gWbOrM6ifR0xvXHTwylrUv1v284THuSnN3kkBPtbBeUuYt7H1VgflrdtLOtvW-UtQly4t1mI6CVjJAzn3ADSCzUfQlvkg9J3G"
};

export const WARDROBE_ITEMS: WardrobeItem[] = [
  {
    id: '1',
    name: 'Hand-loomed Banarasi Silk',
    category: 'Ethnic',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAdu0BZZICn1aGvy3bnyvXVFRRs3Q_ZvgLgnxP8A07HHtkJtwIrq1OvEUR59_r-mhWyHX6yPj9YuVIRLMeHlReQvvE-uxUNYSboJZ6S2gzJx29qDRZEMcJuPhGwbSYkKSHEkgK7qGko5uQZuEziXg2_OQeQfXAuvv4Au84m1YotBoLfG7MK2JJY_xcKawdFpZm405Cazp52I1K5G5V5WPK6cCHUOTR3BBSj4s1URRSuCziq6qiqlTXJ0SEfPpXSkzxU2XS1kokJGJQv',
    description: 'Pure silk with metallic thread embroidery, curated for heritage events.'
  },
  {
    id: '2',
    name: 'Essential Pima Tee',
    category: 'Tops',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAc9j-CsbU62-06zOwjHMjUWtbgg9tuwHlniPdt7byEUo-bpGFA21NygP5MtUDWlhINMAA-0yX3tnuZgBDldB4Yy9gLb7mrNZCdKpNZWvwxXCbyic8G1W1UhI4RGPutHHZ0Y34vccF1c8pjXsz8vTultpM0FFwLU2X-WiwoMCgGBkgOYP3iOXeXd-O_Wvoc0L18ngQVPKyiiBg1-t3pOn_5lIERm_5AeKbwt6oaCF5nbwR-bOQcWGgZjh5OcpWSH80EQ51hFD4VmBzW'
  },
  {
    id: '3',
    name: 'Terracotta Linen Pant',
    category: 'Bottoms',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuARrerhAAPUr4j_S3udhws03-NSLONFcknOn4L6u64cuh6FEXflhrwCHwSQzJk5B3qlDggIeYx8WfpiaNOEufsUwzkBgcEDqxBP_A4tTT2fXs_dEFxy2bnqyJdk1S6FVyiPzYiHvRSU2ELxp0dkHMi1HutZ31XHGSVtGEVTOobZZIO2q4_PeDzhmkypqfMEIWvjJkHtuxQRY3Dp1q4Z6F62yTSDmkSKEiIwZzXvxi6yQlWbwZ5uyQKjzhEUDNSJCpRGe-60K4qMKEQ1'
  },
  {
    id: '4',
    name: 'Tan Leather Loafer',
    category: 'Footwear',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAgHiAovhuS-5R295A1ci4jHvHKd77907GZikeEw1Aslw9ofOXmJiJ54R7PjRHMdUADUUDnIuAnkt0DDmULmYTkQaXe0Ms24Khbp1rC5kFEEiSfGT3njx9tgdcB0yA811h4gEwpGx2ZiH1lj-wO8IGnVT1lq8yw3lAAhJuRdHfbqo4yk_q5csfp1nEMITiDO8XbcSAlaLuRrAzf3nwqvGyealto7i1SPNrYeqlWEB0c7V4lHJYjtkle4o2IfQUmE_EgCpm4fOFfHMZm'
  },
  {
    id: '5',
    name: 'Oxford Poplin Shirt',
    category: 'Tops',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD-m75lcJWwMUxJnB1m2lIpTmj0eUMvJyu3HN4ubExTO30WkaMDs8Vqj-cH3NF0qEtUkxRIUOCMj9UbK2skrmOW6qNVMdwZk3uTS8f-4wkXZ2aeZKpG4UmRv-jeYe7vK08s7CNu1Tunp_-tkqRs5T-JY4fw3LWRqK_8OMbXMtqGSt-MresV5dLRAIw2CJGN_d58siB_UAVg4K05Lh1PhLfj7-ScwpCfenlXUPR7RQTPM0pL7lN45hg22iOvCdb67pKHHfOKSvzz_Zcc'
  }
];

export const OUTFITS: Outfit[] = [
  {
    id: 'o1',
    name: 'Terracotta Sunset Fusion',
    description: 'Combining a classic Chikankari silhouette with tailored chinos for an elevated office-to-evening transition.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDg4RQ3XfuRqa9xqFsOrwPnAKt3t_v6s9LqUOXQQrDQ3OuE2AQEIPSK8ynVUgIhELLuP7ghn3b85y1tlXtn7u--i3XG3tUqRN7zugL-44ThnfVHhDA1shGUeQM7wt9gDJWhCloayCcnnJTOWL_umfbxkSMKbyWt0X0lAkBJVOoQy1UMK1HEbDoFf07LVXxaZXafci31qMYYxEUj7A-J1Etx-fXM_XO9RFE9ynrY1OyN36d6ut-EZisLiUzAmlbf10zgmKl1BM0gE7vQ',
    tags: ['Formal', 'Hand-loomed'],
    items: [WARDROBE_ITEMS[2], WARDROBE_ITEMS[4]]
  },
  {
    id: 'o2',
    name: 'Urban Minimalist',
    description: 'A minimalist outfit consisting of an olive green oversized shirt and black tailored trousers.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB9czBNjdw8deQ4Di8k0kFwmyEbxL9pzmZRKhjcASqM2Ss9PDYRwivkSqfe1o2sX3yasx-4FbBdkX7OHTVf7mbRjETtITiktgDcuDeTlAQjz_rN_n4rVEwttjmGx7KZB3amc1P0i0C4DJ1GpK7wGW3396t8DdmTWsIc8HTWUwwoUaaqjze5EtEUpuCCFxwA1Cjd3u43W_7tCekiufSTY8upyZyPnAOjrDzxehmexiNVzHhVSRui1uwuaN3vq-BSLarZdiY87L8rnccb',
    tags: ['Casual'],
    items: []
  },
  {
    id: 'o3',
    name: 'Executive Edge',
    description: 'A sophisticated navy blue blazer over a clean white t-shirt and grey slacks.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAVBT-_0IznAgCllG8MLb9xUQ0hyuMz5owop_FRQJsHqOZWriRn1moNE83NmCeySSMjlSnICg68Cv5DWaOw9FDJR3zu89y_4r6ZlqEQHUwX0iRFOUzu7PyDBSCcmI7cXsTvQy8-KXV7i3gthWbrcvL_yWOVRvvKE_S-ZHz2M46tzlPwSjkUTJPQcRfbJaY8iKAVntLOqw2yghNLU-E8rejcsRzgqxsBsPSBxmitQGowSQz2cVqWPmCaw-WU22BCHhmlySO-mQEBvj6Q',
    tags: ['Formal'],
    items: []
  },
  {
    id: 'o4',
    name: 'Resort Luxe',
    description: 'Casual summer ensemble featuring a soft pink linen shirt and cream shorts.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAiwlidf4u691uA7Cr7aRXz-94ikqhK-MEVsBrNNVMblaR1LM-paoqFJ9BfsFgoXTMtVyyNBk3GPH1-jwghRiz7mwYPQFh6rfwwLo30lUn2Gywmoc7gei_3T2qGvi0uz50bvXaBwVL9Sg8Whaz5SFb9zNwLxSIxTZU9ICzqJQyRUUGUZmgBT0lyfY_GzOdYk2_qlDwoy_AbivV2R3aTrT0erbfFSV7wgs-Vxu62ASZs4-wBWRHbEE5EmmHoO_5mqr8XzSMN0ijR5ALY',
    tags: ['Relaxed'],
    items: []
  }
];
