import { useEffect } from 'react'
import PageTitle from '../Helpers/PageTitle'
import Layout from '../Partials/Layout'

export default function ReturnRefund () {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])
  return (
    <Layout childrenClasses='pt-0 pb-0'>
      <div className='terms-condition-page w-full bg-white pb-[30px]'>
        <div className='w-full mb-[30px]'>
          <PageTitle
            breadcrumb={[
              { name: 'home', path: '/' },
              { name: 'Return-Refund', path: 'return-refund' }
            ]}
            title='Return and Refund Policy'
          />
        </div>
        <div className='w-full'>
          <div className='container-x mx-auto'>
            <div className='content-item w-full mb-10'>
              <h3 className='mb-2'>Last updated: March 26, 2024</h3>
              <p className='text-[15px] text-qgraytwo leading-7'>
                Thank you for shopping at Juza Foods.
                <br />
                If, for any reason, You are not completely satisfied with a
                purchase, We invite You to review our policy on refunds and
                returns. The following terms are applicable for any products
                that You purchased with Us.
              </p>
            </div>

            <div className='content-item w-full mb-10'>
              <h2 className='text-[18px] font-medium text-qblack mb-2'>
                01. Interpretation and Definitions
              </h2>
              <h4 className='mb-5'>Interpretation</h4>
              <p className='text-[15px] text-qgraytwo leading-7 mb-10'>
                The words of which the initial letter is capitalized have
                meanings defined under the following conditions. The following
                definitions shall have the same meaning regardless of whether
                they appear in singular or in plural.
              </p>
              <div>
                <h2 className='text-[18px] font-medium text-qblack mb-3'>
                  Definitions
                </h2>
                <h4 className='mb-5'>
                  For the purposes of this Return and Refund Policy:
                </h4>
                <ul className='list-disc ml-5'>
                  <li className='text-[15px] text-qgraytwo leading-7'>
                    <strong className='text-gray-600'>Company</strong> (referred to as either &quot;the
                    Company&quot;, &quot;We&quot;, &quot;Us&quot; or
                    &quot;Our&quot; in this Agreement) refers to Juza Foods,
                    Juza Foods, 237/E, Ciandel Tower, Thencheri, Poovathikkal,
                    Malappuram, 673639, Kerala, India.
                  </li>
                  <li className='text-[15px] text-qgraytwo leading-7'>
                    <strong className='text-gray-600'>Goods</strong> refer to the items offered for sale
                    on the Service.
                  </li>
                  <li className='text-[15px] text-qgraytwo leading-7'>
                    <strong className='text-gray-600'>Orders</strong> mean a request by You to purchase
                    Goods from Us.
                  </li>
                  <li className='text-[15px] text-qgraytwo leading-7'>
                    <strong className='text-gray-600'>Service</strong> refers to the Website.
                  </li>
                  <li className='text-[15px] text-qgraytwo leading-7'>
                    <strong className='text-gray-600'>Website</strong> refers to Juza Foods, accessible
                    from https://juzafoods.com
                  </li>
                  <li className='text-[15px] text-qgraytwo leading-7'>
                    <strong className='text-gray-600'>You</strong> means the individual accessing or using
                    the Service, or the company, or other legal entity on behalf
                    of which such individual is accessing or using the Service,
                    as applicable.
                  </li>
                </ul>
              </div>
            </div>

            <div className='content-item w-full mb-10'>
              <h2 className='text-[18px] font-medium text-qblack mb-5'>
                02. Your Order Cancellation Rights
              </h2>
              <h4 className='mb-5'>Personal Data</h4>
              <p className='text-[15px] text-qgraytwo leading-7 mb-2'>
                You are entitled to cancel Your Order within 7 days without
                giving any reason for doing so. The deadline for cancelling an
                Order is 7 days from the date on which You received the Goods or
                on which a third party you have appointed, who is not the
                carrier, takes possession of the product delivered.
              </p>
              <p className='text-[15px] text-qgraytwo leading-7'>
                In order to exercise Your right of cancellation, You must inform
                Us of your decision by means of a clear statement. You can
                inform us of your decision by:
              </p>
              <ul className='list-disc ml-5'>
                <li className='text-[15px] text-qgraytwo leading-7'>
                  By email: qmarktechnolabs@gmail.com
                </li>
              </ul>
              <p className='text-[15px] text-qgraytwo leading-7'>
                We will reimburse You no later than 14 days from the day on
                which We receive the returned Goods. We will use the same means
                of payment as You used for the Order, and You will not incur any
                fees for such reimbursement.
              </p>
            </div>

            <div className='content-item w-full mb-10'>
              <h2 className='text-[18px] font-medium text-qblack mb-5'>
                03. Conditions for Returns
              </h2>
              <p className='text-[15px] text-qgraytwo leading-7 my-4'>
                In order for the Goods to be eligible for a return, please make
                sure that:
              </p>
              <ul className='list-disc ml-10'>
                <li className='text-[15px] text-qgraytwo leading-7'>
                  The Goods were purchased in the last 7 days
                </li>
                <li className='text-[15px] text-qgraytwo leading-7'>
                  The Goods are in the original packaging
                </li>
              </ul>
              <p className='text-[15px] text-qgraytwo leading-7 my-4'>
                The following Goods cannot be returned:
              </p>
              <ul className='list-disc ml-10'>
                <li className='text-[15px] text-qgraytwo leading-7'>
                  The supply of Goods made to Your specifications or clearly
                  personalized.
                </li>
                <li className='text-[15px] text-qgraytwo leading-7'>
                  The supply of Goods which according to their nature are not
                  suitable to be returned, deteriorate rapidly or where the date
                  of expiry is over.
                </li>
                <li className='text-[15px] text-qgraytwo leading-7'>
                  The supply of Goods which are not suitable for return due to
                  health protection or hygiene reasons and were unsealed after
                  delivery.
                </li>
                <li className='text-[15px] text-qgraytwo leading-7'>
                  The supply of Goods which are, after delivery, according to
                  their nature, inseparably mixed with other items.
                </li>
              </ul>
              <p className='text-[15px] text-qgraytwo leading-7 my-4'>
                We reserve the right to refuse returns of any merchandise that
                does not meet the above return conditions in our sole
                discretion.
                <br />
                Only regular priced Goods may be refunded. Unfortunately, Goods
                on sale cannot be refunded. This exclusion may not apply to You
                if it is not permitted by applicable law.
              </p>
            </div>

            <div className='content-item w-full mb-10'>
              <h2 className='text-[18px] font-medium text-qblack mb-5'>
                04. Returning Goods
              </h2>
              <p className='text-[15px] text-qgraytwo leading-7'>
                You are responsible for the cost and risk of returning the Goods
                to Us. You should send the Goods to the following address:
                <br />
                <strong className='text-gray-600'>
                  Juza Foods, 237/E, Ciandel Tower, Thencheri, Poovathikkal,
                  Malappuram, 673639, Kerala, India
                </strong>
                <br />
                We cannot be held responsible for Goods damaged or lost in
                return shipment. Therefore, We recommend an insured and
                trackable mail service. We are unable to issue a refund without
                actual receipt of the Goods or proof of received return
                delivery.
                <br />
                At Juza Foods, we strive to ensure customer satisfaction with
                every purchase. If for any reason you are not completely
                satisfied with your order, we offer a hassle-free return and
                refund process. Upon receiving your returned product,{' '}
                <strong className='text-gray-600'>
                  we will initiate the refund process within{' '}
                  <strong className='text-gray-600'>5 business days</strong>.
                </strong>
              </p>
              <h4 className='mt-4 mb-2 font-medium'>
                Refund Processing Timeframe:
              </h4>
              <p className='text-[15px] text-qgraytwo leading-7 mb-2'>
                Once the returned item is received and inspected, we will
                process the refund within{' '}
                <strong className='text-gray-600'>5 business days</strong>.
              </p>
              <h4 className='mt-4 mb-2 font-medium'>
                Refund Credited Timeframe:
              </h4>
              <p className='text-[15px] text-qgraytwo leading-7 mb-2'>
                After the refund is processed, it may take an additional {' '}
                <strong className='text-gray-600'>
                   5&ndash;7 business days
                </strong>{' '}
                for the amount to reflect in your original method of payment,{' '}
                depending on your bank or card issuer.
              </p>
              <p className='text-[15px] text-qgraytwo leading-7 mt-4'>
                We appreciate your patience and understanding as we work
                diligently to ensure a smooth refund experience. If you have any
                questions or concerns regarding your refund, please do not
                hesitate to contact our customer support team.
              </p>
            </div>

            <div className='content-item w-full mb-10'>
              <h2 className='text-[18px] font-medium text-qblack mb-5'>
                05. Gifts
              </h2>
              <p className='text-[15px] text-qgraytwo leading-7'>
                If the Goods were marked as a gift when purchased and then
                shipped directly to you, You&apos;ll receive a gift credit for
                the value of your return. Once the returned product is received,
                a gift certificate will be mailed to You.
                <br />
                If the Goods weren&apos;t marked as a gift when purchased, or
                the gift giver had the Order shipped to themselves to give it to
                You later, We will send the refund to the gift giver.
              </p>
            </div>

            <div className='content-item w-full mb-10'>
              <h2 className='text-[18px] font-medium text-qblack mb-5'>
                06. Contact Us
              </h2>
              <p className='text-[15px] text-qgraytwo leading-7'>
                If you have any questions about this Return and Refund Policy,
                You can contact us:
              </p>
              <ul className='list-disc ml-10'>
                <li className='text-[15px] text-qgraytwo leading-7'>
                  By email: qmarktechnolabs@gmail.com
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}
