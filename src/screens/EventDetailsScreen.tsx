import { ActivityIndicator, SafeAreaView, ScrollView, Text, View } from 'react-native';
import React, { useEffect } from 'react';
import { RouteProp, useRoute } from '@react-navigation/native';
import { observer } from 'mobx-react-lite';

import { RootStackParamList } from '../types/navigation';
import { AutoHeightImage } from '../components';
import { formatDateTime } from '../utils/date';
import { eventStore } from '../stores';
import { EventSourceEnum } from '../types/event';
import { formatPrice, formatPriceLevel } from '../utils/number';

const EventDetailsScreen = observer(() => {
  const route = useRoute<RouteProp<RootStackParamList, 'Details'>>();
  const { id: eventId, source: eventSource } = route.params;

  useEffect(() => {
    if (eventId && eventSource) {
      eventStore.getSelectedEvent(eventId, eventSource);
    }

    return () => {
      eventStore.clearSelectedEvent();
    };
  }, [eventId, eventSource]);

  if (eventStore.selectedEventError) {
    return (
      <SafeAreaView className="flex-1 bg-white items-center justify-center p-4">
        <Text className="text-md font-semibold text-center color-red-500">{eventStore.selectedEventError}</Text>
      </SafeAreaView>
    );
  }

  if (!eventStore.selectedEvent) {
    return <ActivityIndicator className="my-2" />;
  }

  const event = eventStore.selectedEvent;
  const imageUri = event.images[0];

  const renderEventPrice = () => {
    switch (event.source) {
      case EventSourceEnum.YELP:
        return (
          <Text className="text-md mt-1">
            Estimated cost:
            <Text className="text-md font-semibold">{` ${event.estimatedCost}`}</Text>
          </Text>
        );
      case EventSourceEnum.FOURSQUARE:
        return (
          <Text className="text-md mt-1">
            Price level:
            <Text className="text-md font-semibold">{` ${formatPriceLevel(event.price)}`}</Text>
          </Text>
        );
      case EventSourceEnum.TICKETMASTER:
        return (
          <View className="mt-1 gap-1">
            <Text className="text-md">Price ranges:</Text>
            {event.priceRanges.map((range, i) => (
              <View key={i}>
                <Text className="text-md font-semibold">{`$${formatPrice(range.min)} - $${formatPrice(range.max)}`}</Text>
              </View>
            ))}
          </View>
        );
      default:
        return <View />;
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView contentContainerClassName="p-4">
        {imageUri ? (
          <AutoHeightImage uri={imageUri} />
        ) : (
          <View className="w-full h-48 bg-slate-200 rounded-sm items-center justify-center">
            <Text className="text-sm color-gray-500">No image</Text>
          </View>
        )}
        <View className="mt-2 mb-4 gap-2">
          <Text className="text-2xl font-bold text-center">{event.name}</Text>
          {!!event.category && (
            <Text className="text-xs font-normal self-center color-gray-500 bg-slate-200 px-1.5 py-1 rounded-xl">
              {event.category}
            </Text>
          )}
        </View>
        <Text className="text-md mt-1">
          Start date:
          <Text className="text-md font-semibold">{` ${formatDateTime(event.startTime)}`}</Text>
        </Text>
        {!!event.endTime && (
          <Text className="text-md mt-1">
            End date:
            <Text className="text-md font-semibold">{` ${formatDateTime(event.endTime)}`}</Text>
          </Text>
        )}
        <Text className="text-md mt-1">
          Location:
          <Text className="text-md font-semibold">{` ${event.location}`}</Text>
        </Text>
        {renderEventPrice()}

        <Text className="text-md mt-4">Description:</Text>
        <Text className="text-lg mt-1">{event.description}</Text>
      </ScrollView>
    </SafeAreaView>
  );
});

export default EventDetailsScreen;
