import {SafeAreaView} from "react-native-safe-area-context";
import {FlatList, Pressable, Text, TouchableOpacity, View} from "react-native";
import {images, offers} from "@/constants";
import {Fragment} from "react";
import {Image} from "react-native";
import cn from 'clsx';
import CartButton from "@/components/CartButton";

export default function Index() {
    return (
        <SafeAreaView className="flex-1 bg-white">

            <FlatList
                data={offers}
                renderItem={({ item,index }) => {
                    const isEven = index %2 === 0;

                    // @ts-ignore
                    return (
                        <View>
                            <Pressable
                                // 1. ADD a fixed height here. Adjust h-40 (160px) as needed.
                                className={cn("offer-card rounded-2xl overflow-hidden h-40", isEven ? 'flex-row-reverse' : 'flex-row')}
                                style={{backgroundColor: item.color}}
                                android_ripple={{color: "#fffff22"}}
                            >
                                {({pressed}) => (
                                    <Fragment>
                                        <View className={"h-full w-1/2"}>
                                            {/* 2. (Optional but recommended) CHANGE resizeMode to "cover" for better visuals */}
                                            <Image source={item.image} className={"size-full"} resizeMode={"cover"} />
                                        </View>

                                        <View className={cn("offer-card__info", isEven ? 'pl-10': 'pr-10')}>
                                            <Text className="h1-bold text-white leading-tight">
                                                {item.title}
                                            </Text>
                                            <Image
                                                source={images.arrowRight}
                                                className="size-10"
                                                resizeMode="contain"
                                                tintColor="#ffffff"
                                            />
                                        </View>
                                    </Fragment>
                                )}
                            </Pressable>
                        </View>
                    )
                }}
                // 3. ADD a separator component for consistent spacing
                ItemSeparatorComponent={() => <View className="h-4" />} // Adds a 16px vertical gap
                // 4. (Correction) I noticed "pd-28", which is likely a typo. I changed it to "pb-28" for padding-bottom.
                contentContainerClassName="pb-28 px-5"
                ListHeaderComponent={() => (
                    <View className="flex-between flex-row w-full my-5 ">
                        <View className="flex-start">
                            <Text className="small-bold text-primary">Deliver TO</Text>
                            <TouchableOpacity className="flex-center flex-row gap-x-1 mt-0.5">
                                <Text className="paragraph-bold text-dark-100">Croatia</Text>
                                <Image source={images.arrowDown} className="size-3" resizeMode="contain" />
                            </TouchableOpacity>
                        </View>

                        <CartButton />
                    </View>
                )}
            />
        </SafeAreaView>
    );
}