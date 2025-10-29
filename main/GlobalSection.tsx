import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import { FlatList } from 'react-native-gesture-handler';
const GlobalSection = () => {
    const [selectedDate, setSelectedDate] = React.useState(20);

    const days = [
        { day: "Sun", date: 22 },
        { day: "Mon", date: 23 },
        { day: "Tue", date: 24 },
        { day: "Wed", date: 25 },
        { day: "Thu", date: 26 },
        { day: "Fri", date: 27 },
        { day: "Sat", date: 28 },
    ]
    return (
        <View style={styles.container}>
            <View>
                <Image source={{ uri: 'https://img.freepik.com/free-vector/laptop-with-program-code-isometric-icon-software-development-programming-applications-dark-neon_39422-971.jpg?semt=ais_hybrid&w=740&q=80' }}
                    style={{ width: '90%', height: 200, marginHorizontal: 'auto', borderRadius: 10 }} />
            </View>
            <FlatList
                data={days}
                horizontal
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item) => item.date.toString()}
                contentContainerStyle={styles.listContainer}
                renderItem={({ item }) => {
                    const isSelected = item.date === selectedDate;
                    return (
                        <TouchableOpacity
                            style={[
                                styles.dateContainer,
                                isSelected && styles.selectedDateContainer,
                            ]}
                            onPress={() => setSelectedDate(item.date)}
                        >
                            <Text
                                style={[
                                    styles.dayText,
                                    isSelected && styles.selectedDayText,
                                ]}
                            >
                                {item.day}
                            </Text>
                            <Text
                                style={[
                                    styles.dateText,
                                    isSelected && styles.selectedDateText,
                                ]}
                            >
                                {item.date}
                            </Text>
                        </TouchableOpacity>
                    );
                }}
            />

            <View>

                <Text style={{ fontWeight: 'bold', fontSize: 28, padding: 20, paddingTop: 30 }}>Your Plans</Text>
                <View style={styles.footer}>
                    <View style={styles.planCard}>
                        <Text style={{ paddingLeft: 20, }}>Medium</Text>
                        <Text style={{ fontWeight: 'bold', fontSize: 28, paddingLeft: 20 }}>Yoga Group</Text>
                        <Text style={{ paddingLeft: 20, }}>25 Nov.</Text>
                        <Text style={{ paddingLeft: 20, }}>14:00-15:00</Text>
                        <Text style={{ paddingLeft: 20, }}>A5 room</Text>

                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 20 }}>
                            <Image source={{ uri: 'https://img.freepik.com/free-vector/flat-design-people-doing-yoga-illustration_23-2149436181.jpg?w=740&t=st=1700847201~exp=1700847801~hmac=3f4f3f5f4e4e4e4e4e4e4e4e4e4e4e4e4e4e4e4e4e4e4e4e4e4e4e4e4e4e' }}
                                style={{ width: 50, height: 50, borderRadius: 25, marginTop: 20, marginLeft: 20 }} />

                            <Text style={{ fontWeight: 'bold', alignItems: 'center' }}>Tiffany way</Text>
                        </View>
                    </View>
                    <View>

                    <View style={styles.planCard2}>
                        <Text style={{ paddingLeft: 20, }}>Light</Text>
                        <Text style={{ fontWeight: 'bold', fontSize: 28, paddingLeft: 20 }}>Balance</Text>
                        <Text style={{ paddingLeft: 20, }}>28 Nov.</Text>
                        <Text style={{ paddingLeft: 20, }}>18:00-19:30</Text>
                        <Text style={{ paddingLeft: 20, }}>A2 room</Text>  
                    </View>
                    <View style={styles.planCard3}>
                        <Text style={{ paddingLeft: 20, }}>Light</Text>
                        <Text style={{ fontWeight: 'bold', fontSize: 28, paddingLeft: 20 }}>Balance</Text>
                       
                    </View>
                    </View>
                </View>
            </View>

        </View>
    )
}

export default GlobalSection

const styles = StyleSheet.create({
    header: {
        backgroundColor: "#CBB3FF",
        padding: 20,
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
    },
    headerText: {
        fontSize: 22,
        fontWeight: "700",
        color: "#fff",
        textAlign: "center",
    },
    listContainer: {
        justifyContent: "space-between",
        paddingHorizontal: 10,
        marginTop: 15,
    },
    dateContainer: {
        alignItems: "center",
        marginHorizontal: 6,
        backgroundColor: "#F3F3F3",
        paddingVertical: 10,
        paddingHorizontal: 15,
        borderRadius: 30,
    },
    selectedDateContainer: {
        backgroundColor: "#000",
        height: 70,
    },
    dayText: {
        color: "#777",
        fontWeight: "600",
    },
    dateText: {
        color: "#000",
        fontSize: 16,
        fontWeight: "700",
    },
    selectedDayText: {
        color: "#fff",
    },
    selectedDateText: {
        color: "#fff",
    },
    footer: {
        flexDirection: 'row',


    },
    planCard: {
        marginLeft: 20,
        backgroundColor: '#F8B74D',
        width: '47%',
        height: 300,
        borderRadius: 25,
        gap: 7,
        paddingTop: 14,
    },
    planCard2: {
        marginLeft: 20,
        backgroundColor: '#C5D4F5',
        width: '100%',
        height: 180,
        borderRadius: 25,
        paddingTop: 14,
        gap: 7,
    },
     planCard3: {
        marginLeft: 20,
        backgroundColor: '#E6C7FA',
        width: '100%',
        height: 100,
        borderRadius: 25,
        paddingTop: 14,
        marginTop:20,
        gap: 7,
    }
})