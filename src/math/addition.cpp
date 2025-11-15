#include <iostream>

extern "C" double add(double a, double b) {
    return a + b;
}

int main() {
    double x, y;
    std::cin >> x >> y;
    std::cout << add(x, y) << std::endl;
    return 0;
}