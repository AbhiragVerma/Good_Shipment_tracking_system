#include <stdio.h>
#include <string.h>

// include hashmap
#include "/home/abhi/Documents/DSA_Shipment_Project/backend-c/src/hashmap.c"

int main(int argc, char *argv[]) {

    // Dummy data
    insert("P101", "In Transit", "Delhi");
    insert("P102", "Delivered", "Mumbai");

    if (argc < 2) {
        printf("No Package ID provided\n");
        return 0;
    }

    Shipment *s = search(argv[1]);

    if (s != NULL) {
        printf("Status: %s\n", s->status);
        printf("Location: %s\n", s->location);
    } else {
        printf("Package Not Found\n");
    }

    return 0;
}