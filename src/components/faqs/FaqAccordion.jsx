const FaqAccordion = () => {
const accordionItems = [
  {
    id: "faq-1",
    question: "How do I order?",
    answer:
      "Select your preferred service, restaurant, or retailer, choose the item you would like from the menu or catalog and then add it to the cart. Proceed to check out and wait for our customer care representative to confirm your order. You will receive your order confirmation message through the application.",
  },
  {
    id: "faq-2",
    question: "How long does it take for my order to get delivered?",
    answer:
      "It depends on the restaurant’s estimated delivery time. Each restaurant will display its order delivery time in the restaurant’s 'Info' tab. However, the time may vary depending on road traffic congestion.",
  },
  {
    id: "faq-3",
    question: "Why can’t I order from restaurants out of my area?",
    answer:
      "In the interest of best serving all our customers, we limit the maximum distance from the restaurant. This ensures timely delivery and hot food for all.",
  },
  {
    id: "faq-4",
    question: "How much do I pay for my order delivery?",
    answer:
      "This depends on the distance. All products show a delivery fee before order confirmation.",
  },
  {
    id: "faq-5",
    question:
      "Why can’t I find restaurants in my area/My area is not listed on your app?",
    answer:
      "We are constantly extending the reach of our delivery network, and your area may just be next. Please suggest your area by sending us an email at info@afridelivery.com.",
  },
  {
    id: "faq-6",
    question: "I forgot to add an item to my order, what should I do?",
    answer:
      "Contact us if you need to add, remove, or change items from your order. However, please note that if the restaurant has already dispatched your order, any additional items may be accounted for as a new order.",
  },
  {
    id: "faq-7",
    question:
      "The driver did not give me a paper receipt, how do I get my invoice?",
    answer:
      "Our drivers are paperless and don’t carry any form of printed invoice. Your receipt is sent to your email address after the delivery has been made. If you do not receive it, kindly visit the history tab and look for the specific order, where you will then be able to view and print the receipt.",
  },
  {
    id: "faq-8",
    question: "How is the food packaged?",
    answer:
      "Packaging is the responsibility of the restaurant. The packaging depends on the restaurant and the type of food. We, however, offer guidelines to the restaurants to ensure that your food is delivered in good condition.",
  },
  {
    id: "faq-9",
    question:
      "How can I cancel or modify my order after I have already placed it?",
    answer:
      "This can only be done if the restaurant or retailer has not started preparing your order. Restaurant orders can only be canceled within 5 minutes of placing them.",
  },
  {
    id: "faq-10",
    question: "What are your opening hours?",
    answer:
      "We are open 7 days a week from 7:40 HRS to 22:00 HRS Mon-Friday and 9:00 HRS to 22:00 HRS on Saturday and Sunday. Please note that the weekend hours also apply on holidays.",
  },
  {
    id: "faq-11",
    question: "What are my payment options?",
    answer:
      "Cash on Delivery, FNB E-Wallet, Visa and MasterCards, Mobile Money, and AfriDelivery Giftcards.",
  },
  {
    id: "faq-12",
    question:
      "I just placed an order, but I am not sure if you got it! What do I do?",
    answer:
      "We send you an 'order received' message through the in-app chat immediately after the order is received. If you do not receive this message, kindly contact us through the in-app chat or any other method that you prefer.",
  },
  {
    id: "faq-13",
    question: "Can I have multiple delivery addresses for my account?",
    answer:
      "Yes. You can add as many addresses as you need to a single account. Go to 'Saved Addresses' and click on the 'Add New Address' button.",
  },
  {
    id: "faq-14",
    question: "What if something is wrong with my order?",
    answer:
      "Our friendly customer care team will always be there to help. We are happy to assist in resolving inquiries or complaints with the restaurant on your behalf. Just call us at +260211355670 or send us a quick chat message through the in-app chat.",
  },
  {
    id: "faq-15",
    question: "What do I do if my order is late?",
    answer:
      "We always aim to deliver your food within the estimated time. We communicate any possible delays from the restaurant as soon as we hear about them. Delays can occur due to the restaurant taking longer to prepare your order or riders being over capacity. Our team is working hand-in-hand with the restaurants to get your order to you as soon as possible.",
  },
  {
    id: "faq-16",
    question: "Do I need to tip my rider?",
    answer:
      "Tips are not mandatory. Feel free to tip the rider any amount that you can.",
  },
  {
    id: "faq-17",
    question: "How do I use my coupon?",
    answer:
      "There is a coupon section. Kindly fill in the code in that section and then proceed with your order.",
  },
  {
    id: "faq-18",
    question: "How can I reach you if I have more questions?",
    answer:
      "Please feel free to chat with us through the app. The chat button is at the top right of the application.",
  },
];
  

  return (
    <div className="accordion accordion-style-four" id="accordionOne">
      {accordionItems.map((item, index) => (
        <div className="accordion-item" key={item.id}>
          <div className="accordion-header" id={`heading-${index}`}>
            <button
              className={`accordion-button ${index === 0 ? "" : "collapsed"}`}
              type="button"
              data-bs-toggle="collapse"
              data-bs-target={`#collapse-${index}`}
              aria-expanded={index === 0 ? "true" : "false"}
              aria-controls={`collapse-${index}`}
            >
              <span>{`0${index + 1}.`}</span> {item.question}
            </button>
          </div>
          <div
            id={`collapse-${index}`}
            className={`accordion-collapse collapse ${
              index === 0 ? "show" : ""
            }`}
            aria-labelledby={`heading-${index}`}
            data-bs-parent="#accordionOne"
          >
            <div className="accordion-body">
              <p>{item.answer}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FaqAccordion;
