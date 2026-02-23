package com.luxurycars.luxurycars.config;

import com.luxurycars.luxurycars.entity.Car;
import com.luxurycars.luxurycars.entity.CarImage;
import com.luxurycars.luxurycars.entity.User;
import com.luxurycars.luxurycars.repositary.CarRepository;
import com.luxurycars.luxurycars.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.context.event.EventListener;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.Arrays;
import java.util.List;

@Component
public class DataInitializer {

    @Autowired
    private UserService userService;

    @Autowired
    private CarRepository carRepository;

    @EventListener(ApplicationReadyEvent.class)
    @Transactional
    public void seed() {
        // ── Admin User ──
        if (!userService.existsByEmail("admin@luxurycars.com")) {
            User admin = new User();
            admin.setEmail("admin@luxurycars.com");
            admin.setPassword("admin123");
            admin.setFullName("Admin User");
            admin.setPhone("1234567890");
            admin.setRole("ADMIN");
            userService.register(admin);
            System.out.println("✓ Default admin user created (admin@luxurycars.com / admin123)");
        } else {
            System.out.println("✓ Admin user already exists");
        }

        // ── Seed Cars (only if DB is empty) ──
        if (carRepository.count() > 0) {
            System.out.println("✓ Cars already seeded (" + carRepository.count() + " cars)");
            return;
        }

        String now = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss"));

        List<Car> cars = Arrays.asList(
            // ─── 1. Porsche 911 GT3 RS ───
            buildCar("Porsche", "911 GT3 RS", 2025, 525000.0, "White", "Black", "Sports",
                518, 120, "Gasoline", "Dual-Clutch", 2, 2, "RWD",
                "4.0L Naturally Aspirated Flat-6", 184, "3.2s", 346,
                "WP0AF2A91RS123001", "LC-2025-001", "New",
                "Sunroof,Navigation,Heated Seats,Carbon Fiber Trim,Keyless Entry",
                "Adaptive Cruise Control,Lane Keep Assist,Parking Sensors,Airbags (10+)",
                "Apple CarPlay,Bose Sound,Android Auto",
                "Sport Exhaust,Carbon Ceramic Brakes,Launch Control,Active Aero,Sport Differential,Performance Tires",
                "4 years / 50,000 miles", 0, "Full", true,
                "The ultimate track weapon that's street legal. GT3 RS pushes the boundaries of performance with aerodynamics borrowed from motorsport, a screaming naturally aspirated flat-six, and precision handling that sets benchmarks on every circuit.",
                "Factory Carbon Bucket Seats,Weissach Package,Full PPF,Ceramic Coated",
                now, "Available",
                Arrays.asList(
                    "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=800",
                    "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800"
                )),

            // ─── 2. Ferrari SF90 Stradale ───
            buildCar("Ferrari", "SF90 Stradale", 2025, 625000.0, "Red", "Tan", "Sports",
                986, 350, "Hybrid", "Dual-Clutch", 2, 2, "AWD",
                "4.0L Twin-Turbo V8 + 3 Electric Motors", 211, "2.5s", 590,
                "ZFF96LLA1R0123002", "LC-2025-002", "New",
                "Navigation,Heated Seats,Carbon Fiber Trim,Keyless Entry,Ambient Lighting,Power Trunk",
                "360° Camera,Parking Sensors,Auto Emergency Braking,Airbags (10+),Blind Spot Monitor",
                "Apple CarPlay,Premium Audio,Dual Screens",
                "Sport Exhaust,Active Suspension,Carbon Ceramic Brakes,Launch Control,Active Aero,Active Roll Bars",
                "3 years / Unlimited miles", 0, "Full", true,
                "Ferrari's first plug-in hybrid supercar delivers a combined 986 horsepower through an innovative powertrain, blending two turbochargers and three electric motors. The SF90 rewrites the rules of what a road-going Ferrari can achieve.",
                "Assetto Fiorano Package,Full Carbon Fiber Body,One Owner,Factory Warranty",
                now, "Available",
                Arrays.asList(
                    "https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=800",
                    "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800"
                )),

            // ─── 3. Lamborghini Revuelto ───
            buildCar("Lamborghini", "Revuelto", 2025, 608358.0, "Yellow", "Black", "Sports",
                1001, 0, "Hybrid", "Dual-Clutch", 2, 2, "AWD",
                "6.5L Naturally Aspirated V12 + 3 Electric Motors", 217, "2.5s", 535,
                "ZHWEC4ZD5RLA23003", "LC-2025-003", "New",
                "Navigation,Heated Seats,Carbon Fiber Trim,Ambient Lighting,Keyless Entry,Wireless Charging",
                "360° Camera,Parking Sensors,Auto Emergency Braking,Airbags (10+),Lane Keep Assist",
                "Apple CarPlay,Android Auto,Premium Audio",
                "Sport Exhaust,Adaptive Suspension,Carbon Ceramic Brakes,Launch Control,Active Aero,Performance Tires",
                "3 years / Unlimited miles", 0, "Full", true,
                "Lamborghini's flagship V12 hybrid supercar represents the dawn of a new era. The Revuelto pairs a glorious naturally aspirated V12 with three electric motors for over 1,000 combined horsepower and a sound that shakes the earth.",
                "Full Carbon Package,Ad Personam Interior,Delivery Miles Only",
                now, "Available",
                Arrays.asList(
                    "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800",
                    "https://images.unsplash.com/photo-1621135802920-133df287f89c?w=800"
                )),

            // ─── 4. Rolls-Royce Spectre ───
            buildCar("Rolls-Royce", "Spectre", 2025, 420000.0 + 100000, "Black", "Cream", "Coupe",
                577, 500, "Electric", "Automatic", 2, 4, "AWD",
                "Dual Electric Motors", 155, "4.4s", 664,
                "SCA666D09RUX23004", "LC-2025-004", "New",
                "Sunroof,Navigation,Heated Seats,Cooled Seats,Leather Interior,Massage Seats,Ambient Lighting,Keyless Entry,Power Trunk,Wireless Charging,Head-Up Display",
                "Adaptive Cruise Control,Lane Keep Assist,Blind Spot Monitor,Night Vision,360° Camera,Parking Sensors,Auto Emergency Braking,Airbags (10+)",
                "Bose Sound,Apple CarPlay,Android Auto,Rear Entertainment,Dual Screens",
                "Adaptive Suspension,Active Roll Bars",
                "4 years / Unlimited miles", 0, "Full", true,
                "The first fully electric Rolls-Royce is the most refined motor car ever built. Spectre glides in near-silence with over 500 horsepower, coach doors, and the legendary Magic Carpet Ride amplified by instant electric torque.",
                "Starlight Headliner,Bespoke Audio,Coach Doors,Spirit of Ecstasy Illuminated",
                now, "Available",
                Arrays.asList(
                    "https://images.unsplash.com/photo-1563720223185-11003d516935?w=800",
                    "https://images.unsplash.com/photo-1631295868223-63265b40d9e4?w=800"
                )),

            // ─── 5. Bentley Continental GT Speed ───
            buildCar("Bentley", "Continental GT Speed", 2025, 535000.0, "Silver", "Red", "Grand Tourer",
                650, 1200, "Gasoline", "Dual-Clutch", 2, 4, "AWD",
                "6.0L Twin-Turbo W12", 208, "3.5s", 664,
                "SCBCE6ZG9RC123005", "LC-2025-005", "Certified Pre-Owned",
                "Sunroof,Navigation,Heated Seats,Cooled Seats,Leather Interior,Massage Seats,Ambient Lighting,Keyless Entry,Power Trunk,Wireless Charging",
                "Adaptive Cruise Control,Lane Keep Assist,Blind Spot Monitor,360° Camera,Parking Sensors,Auto Emergency Braking,Airbags (10+)",
                "Bang & Olufsen Audio,Apple CarPlay,Android Auto,Rear Entertainment",
                "Sport Exhaust,Adaptive Suspension,Carbon Ceramic Brakes,Active Roll Bars,Sport Differential",
                "3 years / Unlimited miles", 1, "Full", true,
                "The Continental GT Speed is the most dynamic Bentley ever, pairing the legendary 6.0-litre W12 engine with a new electronic all-wheel steering system. Handcrafted luxury meets ferocious grand touring capability.",
                "Mulliner Specification,Naim Audio Upgrade,One Owner,Full Bentley Service History",
                now, "Available",
                Arrays.asList(
                    "https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=800",
                    "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800"
                )),

            // ─── 6. McLaren 750S ───
            buildCar("McLaren", "750S", 2025, 550000.0, "Orange", "Black", "Sports",
                740, 800, "Gasoline", "Dual-Clutch", 2, 2, "RWD",
                "4.0L Twin-Turbo V8", 208, "2.8s", 590,
                "SBM13FCA1RW123006", "LC-2025-006", "Certified Pre-Owned",
                "Navigation,Carbon Fiber Trim,Keyless Entry,Ambient Lighting,Wireless Charging",
                "360° Camera,Parking Sensors,Auto Emergency Braking,Airbags (10+)",
                "Bowers & Wilkins Audio,Apple CarPlay,Android Auto",
                "Sport Exhaust,Adaptive Suspension,Carbon Ceramic Brakes,Launch Control,Active Aero,Performance Tires",
                "3 years / 36,000 miles", 1, "Full", true,
                "The 750S represents the pinnacle of McLaren's Super Series. With 740hp from a twin-turbo V8, carbon fiber MonoCell II chassis, and proactive damping, it delivers a visceral yet composed driving experience.",
                "MSO Bespoke Paint,Carbon Fiber Exterior Pack,Senna Seats,Track Telemetry",
                now, "Available",
                Arrays.asList(
                    "https://images.unsplash.com/photo-1621993202323-f438eec934ff?w=800",
                    "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800"
                )),

            // ─── 7. Aston Martin DBS 770 Ultimate ───
            buildCar("Aston Martin", "DBS 770 Ultimate", 2024, 750000.0, "Green", "Tan", "Grand Tourer",
                759, 250, "Gasoline", "Automatic", 2, 4, "RWD",
                "5.2L Twin-Turbo V12", 211, "3.2s", 664,
                "SCFRMFAW7RGT23007", "LC-2024-007", "New",
                "Navigation,Heated Seats,Cooled Seats,Leather Interior,Carbon Fiber Trim,Keyless Entry,Ambient Lighting",
                "Adaptive Cruise Control,360° Camera,Parking Sensors,Blind Spot Monitor,Airbags (10+)",
                "Bang & Olufsen Audio,Apple CarPlay,Android Auto",
                "Sport Exhaust,Adaptive Suspension,Carbon Ceramic Brakes,Launch Control,Sport Differential",
                "3 years / Unlimited miles", 0, "Full", true,
                "The final edition of the DBS line is the most powerful production Aston Martin ever. 770PS of twin-turbo V12 fury, wrapped in a body of breathtaking beauty. Only 499 units ever made.",
                "Limited Edition #127/499,Carbon Fiber Body Kit,Alcantara Headliner",
                now, "Available",
                Arrays.asList(
                    "https://images.unsplash.com/photo-1596468138838-6fa56f11f028?w=800",
                    "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?w=800"
                )),

            // ─── 8. Mercedes-Benz AMG GT Black Series ───
            buildCar("Mercedes-Benz", "AMG GT Black Series", 2024, 580000.0, "Gray", "Black", "Coupe",
                720, 3400, "Gasoline", "Dual-Clutch", 2, 2, "RWD",
                "4.0L Twin-Turbo Flat-Plane Crank V8", 202, "3.1s", 590,
                "WDDYJ7JA5RA123008", "LC-2024-008", "Certified Pre-Owned",
                "Navigation,Carbon Fiber Trim,Keyless Entry,Ambient Lighting,Head-Up Display",
                "Adaptive Cruise Control,360° Camera,Parking Sensors,Auto Emergency Braking,Airbags (10+)",
                "Burmester Sound,Apple CarPlay,Android Auto",
                "Sport Exhaust,Adaptive Suspension,Carbon Ceramic Brakes,Launch Control,Active Aero,Performance Tires,Active Roll Bars",
                "2 years / 20,000 miles remaining", 1, "Full", true,
                "The pinnacle of the AMG GT family. A flat-plane crank V8 screams to 720 horsepower behind the largest carbon fiber wing Mercedes has ever fitted to a production car. Born on the Nürburgring, refined on every road.",
                "Track Package,Carbon Aero,Roll Cage,Full PPF,Ceramic Coated",
                now, "Available",
                Arrays.asList(
                    "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800",
                    "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800"
                )),

            // ─── 9. BMW XM Label Red ───
            buildCar("BMW", "XM Label Red", 2025, 520000.0, "Red", "White", "SUV",
                738, 2100, "Hybrid", "Automatic", 4, 5, "AWD",
                "4.4L Twin-Turbo V8 + Electric Motor", 155, "3.7s", 590,
                "5UXZJ9C04R9L23009", "LC-2025-009", "New",
                "Sunroof,Navigation,Heated Seats,Cooled Seats,Leather Interior,Massage Seats,Ambient Lighting,Keyless Entry,Power Trunk,Wireless Charging,Head-Up Display",
                "Adaptive Cruise Control,Lane Keep Assist,Blind Spot Monitor,Night Vision,360° Camera,Parking Sensors,Auto Emergency Braking,Airbags (10+)",
                "Bowers & Wilkins Diamond Audio,Apple CarPlay,Android Auto,Rear Entertainment,Dual Screens",
                "Sport Exhaust,Adaptive Suspension,Launch Control,Sport Differential,Active Roll Bars",
                "4 years / 50,000 miles", 0, "Full", true,
                "The most powerful BMW M car ever created. The XM Label Red delivers 738 horsepower from its hybrid V8 powertrain in a commanding luxury SUV body. Aggressive styling meets uncompromising M performance.",
                "Individual Paint,M Carbon Exterior,Full Carbon Interior,Bowers & Wilkins 4D Surround",
                now, "Available",
                Arrays.asList(
                    "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800",
                    "https://images.unsplash.com/photo-1556189250-72ba954cfc2b?w=800"
                )),

            // ─── 10. Audi RS e-tron GT ───
            buildCar("Audi", "RS e-tron GT Performance", 2025, 510000.0, "Blue", "Gray", "Sedan",
                637, 6200, "Electric", "Automatic", 4, 5, "AWD",
                "Dual Permanent Magnet Synchronous Motors", 155, "3.3s", 612,
                "WUAASAF64RN123010", "LC-2025-010", "Certified Pre-Owned",
                "Sunroof,Navigation,Heated Seats,Cooled Seats,Leather Interior,Ambient Lighting,Keyless Entry,Power Trunk,Wireless Charging,Head-Up Display",
                "Adaptive Cruise Control,Lane Keep Assist,Blind Spot Monitor,360° Camera,Parking Sensors,Auto Emergency Braking,Airbags (10+)",
                "Bang & Olufsen Audio,Apple CarPlay,Android Auto,Dual Screens",
                "Adaptive Suspension,Launch Control,Performance Tires,Active Roll Bars,Sport Differential",
                "4 years / 50,000 miles", 1, "Full", true,
                "Audi's electric grand tourer pushes the limits with Porsche Taycan-derived architecture and 637 horsepower. A whisper-quiet cabin meets continent-crushing range and explosive acceleration. The future of RS.",
                "Carbon Optic Package,Laser Headlights,21-inch Forged Wheels,Full Audi Service History",
                now, "Available",
                Arrays.asList(
                    "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800",
                    "https://images.unsplash.com/photo-1542362567-b07e54358753?w=800"
                )),

            // ─── 11. Bugatti Chiron Super Sport ───
            buildCar("Bugatti", "Chiron Super Sport", 2024, 3900000.0, "Blue", "Brown", "Hypercar",
                1578, 500, "Gasoline", "Dual-Clutch", 2, 2, "AWD",
                "8.0L Quad-Turbo W16", 273, "2.3s", 1180,
                "VF9SP3V3XRM123011", "LC-2024-011", "New",
                "Navigation,Leather Interior,Carbon Fiber Trim,Ambient Lighting,Keyless Entry,Wireless Charging",
                "360° Camera,Parking Sensors,Airbags (10+)",
                "Burmester Sound,Apple CarPlay",
                "Sport Exhaust,Adaptive Suspension,Carbon Ceramic Brakes,Launch Control,Active Aero,Active Roll Bars,Performance Tires",
                "4 years / Unlimited miles", 0, "Full", true,
                "The Chiron Super Sport is the ultimate expression of Bugatti's engineering obsession. 1,578 horsepower propels this quad-turbo W16 hypercar to a top speed of 273 mph. Handcrafted in Molsheim, each one is a rolling work of art.",
                "Delivery Miles,Sky View Roof,Two-Tone Heritage Livery,Full Spec Sheet Available",
                now, "Available",
                Arrays.asList(
                    "https://images.unsplash.com/photo-1600712242805-5f78671b24da?w=800",
                    "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800"
                )),

            // ─── 12. Maserati MC20 Cielo ───
            buildCar("Maserati", "MC20 Cielo", 2025, 570000.0, "White", "Red", "Convertible",
                621, 1800, "Gasoline", "Dual-Clutch", 2, 2, "RWD",
                "3.0L Twin-Turbo V6 Nettuno", 202, "2.9s", 538,
                "ZAM5CRJ09RX123012", "LC-2025-012", "Certified Pre-Owned",
                "Navigation,Carbon Fiber Trim,Leather Interior,Heated Seats,Keyless Entry,Ambient Lighting",
                "360° Camera,Parking Sensors,Auto Emergency Braking,Airbags (10+),Blind Spot Monitor",
                "Sonus Faber Audio,Apple CarPlay,Android Auto",
                "Sport Exhaust,Adaptive Suspension,Carbon Ceramic Brakes,Launch Control,Performance Tires",
                "2 years / 30,000 miles remaining", 1, "Full", true,
                "The MC20 Cielo is Maserati's return to mid-engine supercar greatness, now with a retractable glass roof. The Nettuno V6 engine uses F1-derived pre-chamber combustion for thrilling power in a beautifully sculpted Italian body.",
                "Electrochromic Glass Roof,Full Carbon Pack,One Owner,Sonus Faber Upgrade",
                now, "Available",
                Arrays.asList(
                    "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=800",
                    "https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=800"
                )),

            // ─── 13. Porsche Cayenne Turbo GT ───
            buildCar("Porsche", "Cayenne Turbo GT", 2025, 540000.0, "Black", "Black", "SUV",
                631, 4500, "Gasoline", "Automatic", 4, 5, "AWD",
                "4.0L Twin-Turbo V8", 186, "3.1s", 627,
                "WP1BG2AY1RDA23013", "LC-2025-013", "Certified Pre-Owned",
                "Sunroof,Navigation,Heated Seats,Cooled Seats,Leather Interior,Carbon Fiber Trim,Keyless Entry,Power Trunk,Wireless Charging,Head-Up Display",
                "Adaptive Cruise Control,Lane Keep Assist,Blind Spot Monitor,Night Vision,360° Camera,Parking Sensors,Auto Emergency Braking,Airbags (10+)",
                "Burmester Sound,Apple CarPlay,Android Auto,Rear Entertainment",
                "Sport Exhaust,Adaptive Suspension,Carbon Ceramic Brakes,Launch Control,Active Roll Bars,Sport Differential,Performance Tires",
                "2 years remaining", 1, "Full", true,
                "The Cayenne Turbo GT once held the Nürburgring SUV lap record. With 631 horsepower, titanium exhaust, and track-honed suspension, it defies physics for a vehicle of its size. A supercar in SUV clothing.",
                "Lightweight Sport Package,Titanium Exhaust,Carbon Roof,One Owner",
                now, "Available",
                Arrays.asList(
                    "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800",
                    "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800"
                )),

            // ─── 14. Ferrari 296 GTB ───
            buildCar("Ferrari", "296 GTB Assetto Fiorano", 2025, 680000.0, "Yellow", "Black", "Sports",
                819, 600, "Hybrid", "Dual-Clutch", 2, 2, "RWD",
                "3.0L Twin-Turbo V6 + Electric Motor", 205, "2.9s", 546,
                "ZFF36NLA5R0123014", "LC-2025-014", "New",
                "Navigation,Carbon Fiber Trim,Leather Interior,Heated Seats,Keyless Entry,Ambient Lighting",
                "360° Camera,Parking Sensors,Auto Emergency Braking,Airbags (10+)",
                "Apple CarPlay,Premium Audio",
                "Sport Exhaust,Adaptive Suspension,Carbon Ceramic Brakes,Launch Control,Active Aero,Performance Tires",
                "3 years / Unlimited miles", 0, "Full", true,
                "Ferrari's first rear-wheel-drive V6 hybrid delivers a staggering 819 combined horsepower. The 296 GTB signals the future of Maranello: electrified, lighter, and devastatingly fast, with a sound profile engineered to thrill.",
                "Assetto Fiorano Package,Carbon Wheels,Racing Stripes,Delivery Miles",
                now, "Available",
                Arrays.asList(
                    "https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=800",
                    "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800"
                )),

            // ─── 15. Rolls-Royce Cullinan Black Badge ───
            buildCar("Rolls-Royce", "Cullinan Black Badge", 2025, 750000.0, "Black", "Black", "SUV",
                591, 3200, "Gasoline", "Automatic", 4, 5, "AWD",
                "6.75L Twin-Turbo V12", 155, "4.5s", 664,
                "SCA666D04RU123015", "LC-2025-015", "Certified Pre-Owned",
                "Sunroof,Navigation,Heated Seats,Cooled Seats,Leather Interior,Massage Seats,Ambient Lighting,Keyless Entry,Power Trunk,Wireless Charging,Head-Up Display",
                "Adaptive Cruise Control,Lane Keep Assist,Blind Spot Monitor,Night Vision,360° Camera,Parking Sensors,Auto Emergency Braking,Airbags (10+)",
                "Bose Sound,Apple CarPlay,Android Auto,Rear Entertainment,Dual Screens",
                "Adaptive Suspension,Active Roll Bars",
                "4 years / Unlimited miles", 1, "Full", true,
                "The Cullinan Black Badge is the alter ego of luxury SUVs — darker, more powerful, and unapologetically bold. A V12 heart wrapped in the darkest chromium and hand-polished carbon fiber. The world bows as you pass.",
                "Starlight Headliner,Recreation Module,Champagne Cooler,One Owner,Full RR Service",
                now, "Available",
                Arrays.asList(
                    "https://images.unsplash.com/photo-1563720223185-11003d516935?w=800",
                    "https://images.unsplash.com/photo-1631295868223-63265b40d9e4?w=800"
                )),

            // ─── 16. Lamborghini Urus Performante ───
            buildCar("Lamborghini", "Urus Performante", 2025, 580000.0, "Gray", "Black", "SUV",
                657, 2800, "Gasoline", "Automatic", 4, 5, "AWD",
                "4.0L Twin-Turbo V8", 190, "3.3s", 627,
                "ZPBUA1AL9RLA23016", "LC-2025-016", "Certified Pre-Owned",
                "Sunroof,Navigation,Heated Seats,Cooled Seats,Carbon Fiber Trim,Keyless Entry,Power Trunk,Wireless Charging,Head-Up Display",
                "Adaptive Cruise Control,Lane Keep Assist,Blind Spot Monitor,360° Camera,Parking Sensors,Auto Emergency Braking,Airbags (10+)",
                "Bang & Olufsen Audio,Apple CarPlay,Android Auto,Rear Entertainment",
                "Sport Exhaust,Adaptive Suspension,Carbon Ceramic Brakes,Launch Control,Active Roll Bars,Sport Differential,Performance Tires",
                "2 years remaining", 1, "Full", true,
                "The Urus Performante strips weight and adds aggression to the world's first super-SUV. Akrapovič exhaust bellows from a 657-horsepower V8, while a rally-inspired chassis tames corners no SUV should attempt.",
                "Full Carbon Aero Kit,Akrapovič Exhaust,23-inch Forged Wheels,One Owner",
                now, "Available",
                Arrays.asList(
                    "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800",
                    "https://images.unsplash.com/photo-1621135802920-133df287f89c?w=800"
                )),

            // ─── 17. Bentley Flying Spur Mulliner ───
            buildCar("Bentley", "Flying Spur Mulliner", 2025, 620000.0, "Blue", "Cream", "Sedan",
                542, 5000, "Hybrid", "Dual-Clutch", 4, 5, "AWD",
                "2.9L Twin-Turbo V6 + Electric Motor", 177, "4.1s", 553,
                "SCBED5ZG6RC123017", "LC-2025-017", "New",
                "Sunroof,Navigation,Heated Seats,Cooled Seats,Leather Interior,Massage Seats,Ambient Lighting,Keyless Entry,Power Trunk,Wireless Charging,Head-Up Display",
                "Adaptive Cruise Control,Lane Keep Assist,Blind Spot Monitor,Night Vision,360° Camera,Parking Sensors,Auto Emergency Braking,Airbags (10+)",
                "Naim Audio,Apple CarPlay,Android Auto,Rear Entertainment,Dual Screens",
                "Adaptive Suspension,Active Roll Bars",
                "4 years / 50,000 miles", 0, "Full", true,
                "The Flying Spur Mulliner is Bentley's four-door flagship, handcrafted in Crewe by their most skilled artisans. Every surface is stitched, polished, and veneered to an obsessive standard. The finest luxury sedan in existence.",
                "Mulliner Diamond-Quilted Seats,3D Diamond Knurling,Rotating Display,Naim for Bentley",
                now, "Available",
                Arrays.asList(
                    "https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=800",
                    "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800"
                )),

            // ─── 18. Mercedes-Benz AMG ONE ───
            buildCar("Mercedes-Benz", "AMG ONE", 2024, 2700000.0, "Silver", "Black", "Hypercar",
                1049, 180, "Hybrid", "Dual-Clutch", 2, 2, "AWD",
                "1.6L Turbo V6 + 4 Electric Motors (F1-derived)", 219, "2.9s", 398,
                "W1K7E0CA2RA123018", "LC-2024-018", "New",
                "Navigation,Carbon Fiber Trim,Keyless Entry",
                "360° Camera,Parking Sensors,Airbags (10+)",
                "Apple CarPlay,Premium Audio",
                "Sport Exhaust,Adaptive Suspension,Carbon Ceramic Brakes,Launch Control,Active Aero,Active Roll Bars,Performance Tires",
                "2 years / Unlimited miles", 0, "Full", true,
                "A Formula 1 car for the road. The AMG ONE uses Lewis Hamilton's actual championship-winning 1.6L turbo-hybrid V6 powertrain, detuned to 'merely' 1,049 horsepower. Limited to 275 units worldwide.",
                "Unit #88/275,Full F1-Derived Powertrain,DRS System,Push-Rod Suspension",
                now, "Available",
                Arrays.asList(
                    "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800",
                    "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800"
                )),

            // ─── 19. Aston Martin DBX707 ───
            buildCar("Aston Martin", "DBX707", 2025, 530000.0, "Green", "Tan", "SUV",
                697, 3800, "Gasoline", "Automatic", 4, 5, "AWD",
                "4.0L Twin-Turbo V8", 193, "3.1s", 663,
                "SCFHMFAW4RGT23019", "LC-2025-019", "Certified Pre-Owned",
                "Sunroof,Navigation,Heated Seats,Cooled Seats,Leather Interior,Keyless Entry,Power Trunk,Wireless Charging,Head-Up Display,Ambient Lighting",
                "Adaptive Cruise Control,Lane Keep Assist,Blind Spot Monitor,360° Camera,Parking Sensors,Auto Emergency Braking,Airbags (10+)",
                "Bang & Olufsen Audio,Apple CarPlay,Android Auto,Rear Entertainment",
                "Sport Exhaust,Adaptive Suspension,Carbon Ceramic Brakes,Launch Control,Active Roll Bars,Sport Differential",
                "3 years remaining", 1, "Full", true,
                "The DBX707 is the world's most powerful luxury SUV. 707 PS of twin-turbo V8 fury combined with Q by Aston Martin personalization and a chassis tuned on the Welsh Rally stages. Aristocratic brutality.",
                "Q by Aston Martin Paint,Carbon Ceramic Brakes,22-inch Forged Wheels,One Owner",
                now, "Available",
                Arrays.asList(
                    "https://images.unsplash.com/photo-1596468138838-6fa56f11f028?w=800",
                    "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?w=800"
                )),

            // ─── 20. McLaren Artura Spider ───
            buildCar("McLaren", "Artura Spider", 2025, 560000.0, "White", "Black", "Convertible",
                690, 400, "Hybrid", "Dual-Clutch", 2, 2, "RWD",
                "3.0L Twin-Turbo V6 + Electric Motor", 205, "3.0s", 531,
                "SBM14ACA0RW123020", "LC-2025-020", "New",
                "Navigation,Carbon Fiber Trim,Heated Seats,Keyless Entry,Ambient Lighting,Wireless Charging",
                "360° Camera,Parking Sensors,Auto Emergency Braking,Airbags (10+),Blind Spot Monitor",
                "Bowers & Wilkins Audio,Apple CarPlay,Android Auto",
                "Sport Exhaust,Adaptive Suspension,Carbon Ceramic Brakes,Launch Control,Performance Tires",
                "3 years / 36,000 miles", 0, "Full", true,
                "McLaren's next-generation hybrid supercar with the roof removed. The Artura Spider combines a high-power-density V6 with an integrated electric motor and the all-new McLaren Carbon Lightweight Architecture for raw, open-air performance.",
                "Retractable Hardtop,Electrochromic Roof Panel,MSO Satin Paint,Delivery Miles",
                now, "Available",
                Arrays.asList(
                    "https://images.unsplash.com/photo-1621993202323-f438eec934ff?w=800",
                    "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800"
                ))
        );

        // ── Color Variants (2nd color for each model) ──
        String[][] variants = {
            {"Guards Red", "Black"},         // 1  911 GT3 RS
            {"Silver", "Black"},             // 2  SF90 Stradale
            {"Verde Mantis", "Tan"},         // 3  Revuelto
            {"Midnight Blue", "White"},      // 4  Spectre
            {"British Racing Green", "Cream"},// 5  Continental GT Speed
            {"Saros Gray", "Tan"},           // 6  750S
            {"Jet Black", "Red"},            // 7  DBS 770 Ultimate
            {"Green Hell Magno", "Red"},     // 8  AMG GT Black Series
            {"Black Sapphire", "Red"},       // 9  XM Label Red
            {"Nardo Gray", "Black"},         // 10 RS e-tron GT
            {"Black", "Red"},               // 11 Chiron Super Sport
            {"Blue Infinito", "Tan"},        // 12 MC20 Cielo
            {"Chalk White", "Red"},          // 13 Cayenne Turbo GT
            {"Rosso Corsa", "Red"},          // 14 296 GTB
            {"Dark Emerald", "Cream"},       // 15 Cullinan Black Badge
            {"Blu Nethuns", "White"},        // 16 Urus Performante
            {"Ice White", "Black"},          // 17 Flying Spur Mulliner
            {"Red", "Black"},               // 18 AMG ONE
            {"Lunar Gray", "Black"},         // 19 DBX707
            {"Curacao Blue", "Tan"},         // 20 Artura Spider
        };

        List<Car> allCars = new java.util.ArrayList<>(cars);
        for (int i = 0; i < cars.size(); i++) {
            allCars.add(buildVariant(cars.get(i), variants[i][0], variants[i][1], now));
        }

        carRepository.saveAll(allCars);
        System.out.println("✓ Seeded " + allCars.size() + " luxury cars (" + cars.size() + " models × 2 colors) into the database");
    }

    private Car buildCar(
        String brand, String model, int year, double price,
        String color, String interiorColor, String carType,
        int hp, int mileage, String fuelType, String transmission,
        int doors, int seats, String drivetrain,
        String engine, int topSpeed, String acceleration, int torque,
        String vin, String stockNumber, String condition,
        String features, String safetyFeatures, String entertainmentFeatures, String performanceFeatures,
        String warranty, int previousOwners, String serviceHistory, boolean accidentFree,
        String description, String highlights,
        String createdAt, String status,
        List<String> imageUrls
    ) {
        Car car = new Car();
        car.setBrand(brand);
        car.setModel(model);
        car.setYear(year);
        car.setPrice(price);
        car.setColor(color);
        car.setInteriorColor(interiorColor);
        car.setCarType(carType);
        car.setHorsepower(hp);
        car.setMileage(mileage);
        car.setFuelType(fuelType);
        car.setTransmission(transmission);
        car.setNumberOfDoors(doors);
        car.setNumberOfSeats(seats);
        car.setDrivetrain(drivetrain);
        car.setEngine(engine);
        car.setTopSpeed(topSpeed);
        car.setAcceleration(acceleration);
        car.setTorque(torque);
        car.setVin(vin);
        car.setStockNumber(stockNumber);
        car.setCondition(condition);
        car.setFeatures(features);
        car.setSafetyFeatures(safetyFeatures);
        car.setEntertainmentFeatures(entertainmentFeatures);
        car.setPerformanceFeatures(performanceFeatures);
        car.setWarranty(warranty);
        car.setPreviousOwners(previousOwners);
        car.setServiceHistory(serviceHistory);
        car.setAccidentFree(accidentFree);
        car.setDescription(description);
        car.setHighlights(highlights);
        car.setCreatedAt(createdAt);
        car.setStatus(status);

        for (String url : imageUrls) {
            car.getImages().add(new CarImage(url, car));
        }
        return car;
    }

    private Car buildVariant(Car orig, String color, String interiorColor, String createdAt) {
        Car car = new Car();
        car.setBrand(orig.getBrand());
        car.setModel(orig.getModel());
        car.setYear(orig.getYear());
        car.setPrice(orig.getPrice());
        car.setColor(color);
        car.setInteriorColor(interiorColor);
        car.setCarType(orig.getCarType());
        car.setHorsepower(orig.getHorsepower());
        car.setMileage(orig.getMileage());
        car.setFuelType(orig.getFuelType());
        car.setTransmission(orig.getTransmission());
        car.setNumberOfDoors(orig.getNumberOfDoors());
        car.setNumberOfSeats(orig.getNumberOfSeats());
        car.setDrivetrain(orig.getDrivetrain());
        car.setEngine(orig.getEngine());
        car.setTopSpeed(orig.getTopSpeed());
        car.setAcceleration(orig.getAcceleration());
        car.setTorque(orig.getTorque());
        String origVin = orig.getVin();
        car.setVin(origVin.substring(0, origVin.length() - 1) + "2");
        car.setStockNumber(orig.getStockNumber() + "B");
        car.setCondition(orig.getCondition());
        car.setFeatures(orig.getFeatures());
        car.setSafetyFeatures(orig.getSafetyFeatures());
        car.setEntertainmentFeatures(orig.getEntertainmentFeatures());
        car.setPerformanceFeatures(orig.getPerformanceFeatures());
        car.setWarranty(orig.getWarranty());
        car.setPreviousOwners(orig.getPreviousOwners());
        car.setServiceHistory(orig.getServiceHistory());
        car.setAccidentFree(orig.isAccidentFree());
        car.setDescription(orig.getDescription());
        car.setHighlights(orig.getHighlights());
        car.setCreatedAt(createdAt);
        car.setStatus(orig.getStatus());
        for (CarImage img : orig.getImages()) {
            car.getImages().add(new CarImage(img.getImageUrl(), car));
        }
        return car;
    }
}
