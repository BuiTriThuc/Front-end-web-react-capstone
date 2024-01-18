import GetCurrentUser from '@/app/actions/getCurrentUser';
import ExchangeContainer from '@/app/components/exchange/ExchangeContainer';
import MessageApis from '@/app/actions/MessageApis';
import ConversationApis from '@/app/actions/ConversationApis';
import { Booking } from '@/common/models';
import dayjs from 'dayjs';
import ApartmentForRentApis from '@/app/components/map/apis/ApartmentForRentApis';
import ExchangeApis from '@/app/actions/ExchangeApis';
import { toast } from 'react-hot-toast';


interface IParams {
  exchangeId: string;
}

const exchangeId = async ({ params }: { params: IParams }) => {
  console.log(params.exchangeId);

  const currentUser = await GetCurrentUser();
  const exchange = await ExchangeApis.getCurrentUserExchangeById(params.exchangeId) ;

  const conversation = await ConversationApis.getContactWithOwner(
    currentUser.userId.toString() === exchange?.userId.toString()
    ? exchange?.requestUserId.toString()
    : exchange?.userId.toString())

  const participants = await ConversationApis.getParticipantsByConversationId( conversation.conversationId.toString())
    .catch((response) => {
      if (response && response.response.data) {
        console.log(response.response.data.message);
      }
    })
  const messages = await MessageApis.getMessagesByConversationId( conversation.conversationId.toString());


  const yourTrip: Booking = {  
    availableTimeId: currentUser.userId.toString() === exchange?.userId.toString()?exchange?.availableTimeId:exchange?.requestAvailableTimeId,
    userId: currentUser.userId.toString(),
    checkInDate: currentUser.userId.toString() === exchange?.userId.toString()?exchange?.checkInDate:exchange?.requestCheckInDate,
    checkOutDate: currentUser.userId.toString() === exchange?.userId.toString()?exchange?.checkOutDate:exchange?.requestCheckOutDate,
    numberOfGuest: currentUser.userId.toString() === exchange?.userId.toString()?exchange?.totalMember:exchange?.requestTotalMember,
    userOfBookingRequests: [],
  }

  const exchangeTrip: Booking = {
    availableTimeId: currentUser.userId.toString() === exchange?.userId.toString()?exchange?.requestAvailableTimeId:exchange?.availableTimeId,
    userId: currentUser.userId.toString(),
    checkInDate: currentUser.userId.toString() === exchange?.userId.toString()?exchange?.requestCheckInDate:exchange?.checkInDate,
    checkOutDate: currentUser.userId.toString() === exchange?.userId.toString()?exchange?.requestCheckOutDate:exchange?.checkOutDate,
    numberOfGuest: currentUser.userId.toString() === exchange?.userId.toString()?exchange?.requestTotalMember:exchange?.totalMember,
    userOfBookingRequests: [],
  }

  const yourAvailableTime = await ApartmentForRentApis.getByAvailableTimeId(yourTrip.availableTimeId.toString())
    .catch(err => {
      return null;
    });
  const exchangeAvailableTime = await ApartmentForRentApis.getByAvailableTimeId(exchangeTrip.availableTimeId.toString())
    .catch(err => {
      return null;
    });

  MessageApis.markAsReadByConversationId(conversation.conversationId.toString())
    .catch(err => console.log(err));

  return (
    <div className='h-screen custom-max-height lg:py-1 sm:pt-6 sm:pb-2'>
      <div className='h-screen flex flex-col custom-max-height'>
        <ExchangeContainer initialItems={messages?.reverse()} currentUser={currentUser}
                           conversationId={conversation.conversationId.toString()}
                           users={participants?.map((p) => p?.user)}
                           yourTrip={yourTrip} exchangeTrip={exchangeTrip}
                           yourAvailableTime={yourAvailableTime}
                           exchangeAvailableTime={exchangeAvailableTime}/>
      </div>
    </div>
  );
};

export default exchangeId;
